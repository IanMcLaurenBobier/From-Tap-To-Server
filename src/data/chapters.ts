export interface ChapterSpec {
  id: string;
  number: string;
  label: string;
  shortTitle: string;
  headline: string;
  supportingText: string;
  technicalLabels: string[];
  technicalNote?: string;
}

export const CHAPTERS: ChapterSpec[] = [
  {
    id: 'chapter-01',
    number: '01',
    label: '01 / THE REQUEST',
    shortTitle: 'Origin',
    headline: 'Everything starts with a tap.',
    supportingText:
      'You open your phone, tap a link, and expect a response. But that single action sets an extraordinary chain of events in motion.',
    technicalLabels: ['USER DEVICE', 'REQUEST INITIATED', 'HTTP REQUEST'],
    technicalNote:
      'A touch event triggers the browser to assemble an HTTP request for example.com/article and queue it for network transmission.',
  },
  {
    id: 'chapter-02',
    number: '02',
    label: '02 / ACCESS NETWORK',
    shortTitle: 'Connection',
    headline: 'First, it needs a way out.',
    supportingText:
      'Your phone connects to an access network. It might be Wi-Fi through a wireless router or a cellular connection through a nearby mobile base station.',
    technicalLabels: ['SMARTPHONE', 'WI-FI / CELLULAR', 'ACCESS POINT', 'LOCAL NETWORK'],
    technicalNote:
      'Wi-Fi (IEEE 802.11) and cellular (4G LTE / 5G NR) are alternative first-hop radio links—your device selects one active path to leave the handset.',
  },
  {
    id: 'chapter-03',
    number: '03',
    label: '03 / NETWORK EDGE',
    shortTitle: 'Gateway',
    headline: 'Your request leaves home.',
    supportingText:
      'The router forwards traffic toward the wider internet. Your internet service provider connects your local network to other networks through gateways and routing infrastructure.',
    technicalLabels: ['ROUTER', 'DEFAULT GATEWAY', 'ISP', 'ROUTING'],
    technicalNote:
      'Network Address Translation (NAT) maps your private device address to a public edge address as packets cross the ISP gateway.',
  },
  {
    id: 'chapter-04',
    number: '04',
    label: '04 / DNS RESOLUTION',
    shortTitle: 'Address',
    headline: 'The internet needs an address.',
    supportingText:
      'You know the website by its name. The network needs an IP address to reach it. DNS helps translate the domain name into an address, sometimes using information already stored in a cache.',
    technicalLabels: [
      'DOMAIN NAME',
      'DNS RESOLVER',
      'ROOT DNS',
      'TLD DNS',
      'AUTHORITATIVE DNS',
      'IP ADDRESS',
    ],
    technicalNote:
      'If the recursive resolver already holds a valid cached record, it returns 203.0.113.10 immediately without querying Root, TLD, or Authoritative servers.',
  },
  {
    id: 'chapter-05',
    number: '05',
    label: '05 / INTERNET BACKBONE',
    shortTitle: 'Journey',
    headline: 'Across networks. Across the world.',
    supportingText:
      'Your data travels through interconnected networks. Routers examine destination addresses and forward packets toward their next hop. Fiber-optic infrastructure carries enormous amounts of information across long distances.',
    technicalLabels: [
      'IP PACKETS',
      'ROUTERS',
      'NEXT HOP',
      'AUTONOMOUS SYSTEMS',
      'FIBER OPTIC NETWORK',
    ],
    technicalNote:
      'Routers exchange reachability via BGP across Autonomous Systems. Individual IP packets may take different routes dynamically based on congestion or link state.',
  },
  {
    id: 'chapter-06',
    number: '06',
    label: '06 / SERVER INFRASTRUCTURE',
    shortTitle: 'Destination',
    headline: 'Somewhere, a server is listening.',
    supportingText:
      'The request reaches the destination infrastructure. A load balancer may distribute incoming traffic, an application server processes the request, and a database may provide the information needed.',
    technicalLabels: [
      'DATA CENTER',
      'LOAD BALANCER',
      'APPLICATION SERVER',
      'DATABASE',
      'SERVER RESPONSE',
    ],
    technicalNote:
      'Inside the facility, an edge load balancer terminates incoming connections and dispatches work across healthy application and database tiers.',
  },
  {
    id: 'chapter-07',
    number: '07',
    label: '07 / RETURN JOURNEY',
    shortTitle: 'Response',
    headline: 'The information finds its way back.',
    supportingText:
      'The server sends a response through the network. The data travels back to your device, where the browser processes the response and renders the page you wanted to see.',
    technicalLabels: [
      'HTTP RESPONSE',
      'TCP / QUIC TRANSPORT',
      'NETWORK DELIVERY',
      'BROWSER RENDERING',
      'CONTENT LOADED',
    ],
    technicalNote:
      'HTTPS encrypts the exchange using TLS. Modern HTTP/3 runs over QUIC (UDP), whereas HTTP/1.1 and HTTP/2 commonly use TCP.',
  },
  {
    id: 'chapter-08',
    number: '08',
    label: '08 / THE CONNECTED WORLD',
    shortTitle: 'Big Picture',
    headline: 'One tap. An entire world of infrastructure.',
    supportingText:
      'What feels instant on your screen is the result of millions of interconnected devices, routers, cables, protocols, and servers working together.',
    technicalLabels: [
      'END-TO-END TOPOLOGY',
      'GLOBAL INFRASTRUCTURE',
      '203.0.113.10 ↔ CLIENT',
    ],
  },
];
