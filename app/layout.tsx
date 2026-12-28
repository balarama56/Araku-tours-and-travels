import { Footer } from "./footer";
import "@fontsource-variable/dm-sans";
import "@fontsource/instrument-serif/400.css";
import "./style.css";
import "./travel.css";
import "./sections.css";
import { Header, DestinationMenu } from "./ui";
import { site } from "./data";
export const metadata = {
  metadataBase: new URL(site),
  title: "Araku Tours & Travels | Andhra Pradesh Tour Packages",
  description:
    "Explore Vizag, Araku Valley, Lambasingi and Maredumilli. Compare Andhra Pradesh tour packages and plan a customized trip.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Araku Tours & Travels | Andhra Pradesh Tour Packages",
    description:
      "Compare trips from Vizag to Araku Valley and Lambasingi, or plan a Maredumilli forest stay from Rajahmundry.",
    type: "website",
    url: "/",
    siteName: "Araku Tours & Travels",
    images: ["/hero.webp"],
  },
};
import { ServicesMenu, HotelMenu, SightMenu, GroupMenu } from "./travel-menu";
import { PackageMenu } from "./package-menu";
import "./package-menu.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./premium.css";
import "./package-theme.css";
import SmoothScroll from "./smooth";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PSQ683L6"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <script
          type="text/javascript"
          dangerouslySetInnerHTML={{
            __html: `(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "1000070jo95");`,
          }}
        />
      </head>
      <body id="top">
        <SmoothScroll />
        <Header
          panels={{
            packages: <PackageMenu />,
            groups: <GroupMenu />,
            services: <ServicesMenu />,
            destinations: <DestinationMenu />,
            places: <SightMenu />,
            hotels: <HotelMenu />,
          }}
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
