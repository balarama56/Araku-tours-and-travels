function escapeText(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;")
    .replace(/\r\n?|\n/g, "<br>");
}

export function enquiryHtml(subject: string, received: string, values: Record<string, string>, fields: string[]) {
  const safe = escapeText;
  const timestamp = new Date(received).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata", day: "numeric", month: "short", year: "numeric",
    hour: "numeric", minute: "2-digit", hour12: true,
  });
  const note = values.source === "contact" ? "Message" : "Additional requirements";
  const rows = fields.filter(key => values[key] &&
    !["Name", "Phone", "Message", "Additional requirements", "destinations"].includes(key))
    .map(key => {
      const value = key === "Travel date" || key === "Return date"
        ? new Date(values[key]).toLocaleDateString("en-GB", {
          day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
        }) : values[key];
      return `<tr>
        <th align="left" scope="row" width="42%" style="border-bottom:1px solid #e4ebe6;padding:11px 8px 11px 0;color:#526c63;font-weight:400">${key}</th>
        <td style="border-bottom:1px solid #e4ebe6;padding:11px 0;font-weight:bold;word-break:break-word">${safe(value)}</td>
      </tr>`;
    }).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1"></head>
  <body style="margin:0;background:#f7f2e8">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#f7f2e8"><tr><td align="center" style="padding:22px 10px">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#ffffff" style="max-width:560px;font:15px/1.5 Arial,sans-serif;color:#15362d;border-radius:18px;overflow:hidden">
    <tr><td bgcolor="#15362d" style="padding:25px 22px;border-top:5px solid #e6c18a;color:#ffffff">
      <div style="font:bold 12px Arial,sans-serif;letter-spacing:1.6px;color:#e6c18a">ARAKU TOURS &amp; TRAVELS</div>
      <h1 style="font:normal 29px/1.2 Georgia,serif;margin:14px 0 6px">${safe(subject)}</h1>
      <div style="font-size:13px;color:#d2e8df">${timestamp} IST</div>
    </td></tr>
    <tr><td bgcolor="#e1f3eb" style="padding:16px 22px;word-break:break-word">
      <div style="color:#256451;font-size:11px;letter-spacing:1.5px;font-weight:bold">DESTINATION</div>
      <div style="font:bold 21px/1.4 Georgia,serif">${safe(values.destinations)}</div>
    </td></tr>
    <tr><td style="padding:20px 22px;word-break:break-word">
      <div style="font-size:19px;font-weight:bold;margin-bottom:9px">${safe(values.Name)}</div>
      <a href="tel:${values.Phone}" style="display:inline-block;background:#b94721;color:#fff;text-decoration:none;padding:11px 18px;border-radius:24px;font-weight:bold">Call ${values.Phone}</a>
      ${rows ? `<table aria-label="Trip details" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed;margin-top:14px;font:14px/1.5 Arial,sans-serif;color:#15362d">${rows}</table>` : ""}
      ${values[note] ? `<div style="margin-top:20px;padding:14px 16px;border-left:4px solid #e6a04b;background:#fff4e1;color:#533719;word-break:break-word"><strong style="color:#923619">${note}</strong><br>${safe(values[note])}</div>` : ""}
    </td></tr>
    <tr><td align="center" bgcolor="#15362d" style="padding:14px;color:#f7f2e8;font-size:12px">arakutoursandtravels.com</td></tr>
  </table></td></tr></table></body></html>`;
}
