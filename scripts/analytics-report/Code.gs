/**
 * Mails the website's Google Analytics numbers on the 1st and the 15th.
 *
 * Runs as a Google Apps Script (script.google.com) in the Google account that
 * owns the GA property; this file is the copy to edit, then paste it there.
 * Run `setup` once by hand: it asks for permission, installs the two timers
 * and sends a first report.
 *
 * Each report covers the month so far, up to yesterday. The one on the 1st
 * therefore covers the complete month before.
 */
const PROPERTY = 'properties/571606961';
const RECIPIENT = 'hyperg8.studio@gmail.com';
const SEND_ON_DAYS = [1, 15];

const SECTIONS = [
  { title: 'Per day', dims: ['date'], metrics: ['activeUsers', 'sessions', 'userEngagementDuration'], order: 'date' },
  { title: 'Games seen', dims: ['customEvent:game_id'], metrics: ['totalUsers', 'eventCount'], event: 'game_view' },
  { title: 'How many games visitors get to (visitors who saw at least this many)', dims: ['customEvent:games_seen'], metrics: ['totalUsers'], event: 'game_view', order: 'customEvent:games_seen' },
  { title: 'Clicks to play, by game and platform', dims: ['customEvent:game_id', 'customEvent:game_platform'], metrics: ['eventCount', 'totalUsers'], event: 'link_click', linkType: 'game' },
  { title: 'All links clicked', dims: ['customEvent:link_type', 'linkUrl'], metrics: ['eventCount', 'totalUsers'], event: 'link_click' },
  { title: 'Where visitors come from', dims: ['sessionSourceMedium'], metrics: ['sessions', 'activeUsers'] },
  { title: 'Countries', dims: ['country'], metrics: ['activeUsers', 'sessions'] },
  { title: 'Devices', dims: ['deviceCategory', 'browser'], metrics: ['activeUsers', 'sessions'] },
  { title: 'All events', dims: ['eventName'], metrics: ['eventCount', 'totalUsers'] },
];

const LABELS = {
  date: 'Day', activeUsers: 'Visitors', totalUsers: 'Visitors', newUsers: 'New visitors', sessions: 'Visits',
  userEngagementDuration: 'Time on site', eventCount: 'Count', screenPageViews: 'Page views', engagementRate: 'Engaged visits',
  'customEvent:game_id': 'Game', 'customEvent:game_platform': 'Platform', 'customEvent:games_seen': 'Games seen',
  'customEvent:link_type': 'Type', linkUrl: 'Link', sessionSourceMedium: 'Source', country: 'Country',
  deviceCategory: 'Device', browser: 'Browser', eventName: 'Event',
};

function setup() {
  ScriptApp.getProjectTriggers()
    .filter(t => t.getHandlerFunction() === 'sendReport')
    .forEach(t => ScriptApp.deleteTrigger(t));
  SEND_ON_DAYS.forEach(day =>
    ScriptApp.newTrigger('sendReport').timeBased().onMonthDay(day).atHour(8).create());
  sendReport();
}

function sendReport() {
  const range = monthSoFar(new Date());
  const html = [summary(range)].concat(SECTIONS.map(s => section(s, range))).join('');
  MailApp.sendEmail({
    to: RECIPIENT,
    subject: `hyperg8 website report: ${range.startDate} to ${range.endDate}`,
    body: 'This report needs an email client that shows HTML.',
    htmlBody: `<div style="font:14px/1.5 Arial,sans-serif;color:#1b1d2a;max-width:720px">
      <h2 style="margin:0">hyperg8 website report</h2>
      <p style="margin:4px 0 0;color:#5a5f73">${range.startDate} to ${range.endDate}. Only visitors who accepted cookies are counted.</p>
      ${html}</div>`,
  });
}

/** First day of yesterday's month up to yesterday, as yyyy-MM-dd. */
function monthSoFar(now) {
  const day = d => Utilities.formatDate(d, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  const endDate = day(new Date(now.getTime() - 24 * 60 * 60 * 1000));
  return { startDate: endDate.slice(0, 8) + '01', endDate };
}

function summary(range) {
  const metrics = ['activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'userEngagementDuration', 'engagementRate'];
  const report = run({ dateRanges: [range], metrics: metrics.map(name => ({ name })) });
  const v = report.rows ? report.rows[0].metricValues.map(m => Number(m.value)) : metrics.map(() => 0);
  const [visitors, fresh, visits, views, seconds, engaged] = v;
  return heading('Overview') + table(['', ''], [
    ['Visitors', visitors],
    ['New visitors', fresh],
    ['Visits', visits],
    ['Page views', views],
    ['Average time per visit', duration(visits ? seconds / visits : 0)],
    ['Average time per visitor', duration(visitors ? seconds / visitors : 0)],
    ['Engaged visits', Math.round(engaged * 100) + ' %'],
  ]);
}

function section(s, range) {
  const filters = [];
  if (s.event) filters.push(equals('eventName', s.event));
  if (s.linkType) filters.push(equals('customEvent:link_type', s.linkType));
  const request = {
    dateRanges: [range],
    dimensions: s.dims.map(name => ({ name })),
    metrics: s.metrics.map(name => ({ name })),
    orderBys: [s.order
      ? { dimension: { dimensionName: s.order, orderType: 'NUMERIC' } }
      : { metric: { metricName: s.metrics[0] }, desc: true }],
    limit: 250,
  };
  if (filters.length) request.dimensionFilter = { andGroup: { expressions: filters } };

  let body;
  try {
    const rows = (run(request).rows || []).map(r => [
      ...r.dimensionValues.map((d, i) => dimension(s.dims[i], d.value)),
      ...r.metricValues.map((m, i) => metric(s.metrics[i], Number(m.value))),
    ]);
    body = rows.length ? table([...s.dims, ...s.metrics].map(n => LABELS[n]), rows) : '<p>No data yet.</p>';
  } catch (e) {
    // One failing table must not cost the whole report.
    body = `<p style="color:#b3261e">Could not be read: ${escape(e.message)}</p>`;
  }
  return heading(s.title) + body;
}

const run = request => AnalyticsData.Properties.runReport(request, PROPERTY);
const equals = (fieldName, value) => ({ filter: { fieldName, stringFilter: { value } } });
const dimension = (name, v) => name === 'date' ? `${v.slice(0, 4)}-${v.slice(4, 6)}-${v.slice(6)}` : v;
const metric = (name, v) => name === 'userEngagementDuration' ? duration(v) : v;
const escape = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const heading = t => `<h3 style="margin:28px 0 8px">${escape(t)}</h3>`;

function duration(seconds) {
  const s = Math.round(seconds);
  const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60;
  return (h ? h + ' h ' : '') + (h || m ? m + ' min ' : '') + (s % 60) + ' s';
}

function table(head, rows) {
  const cell = (tag, v) => `<${tag} style="text-align:left;padding:5px 14px 5px 0;border-bottom:1px solid #e3e5ee;word-break:break-word">${escape(v)}</${tag}>`;
  const headRow = head.some(Boolean) ? `<tr>${head.map(h => cell('th', h)).join('')}</tr>` : '';
  return `<table style="border-collapse:collapse;font-size:13px">${headRow}${rows.map(r => `<tr>${r.map(v => cell('td', v)).join('')}</tr>`).join('')}</table>`;
}
