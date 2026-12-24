import { business, phone } from "../data";
export const dynamic = "force-static";
export function GET() {
  const address = business.address.replaceAll(",", "\\,");
  const card = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    "FN:Araku Tours & Travels",
    "N:Araku Tours & Travels;;;;",
    "ORG:Araku Tours & Travels",
    "TEL;TYPE=WORK,VOICE:+" + phone,
    "TEL;TYPE=WORK,VOICE:+" + business.alternate,
    "EMAIL;TYPE=WORK:" + business.email,
    "EMAIL;TYPE=WORK:" + business.otherEmail,
    "ADR;TYPE=WORK:;;" + address + ";;;;India",
    "URL:https://www.arakutourpackages.com/",
    "END:VCARD",
    "",
  ].join("\r\n");
  return new Response(card, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="Araku-Tours.vcf"',
    },
  });
}
