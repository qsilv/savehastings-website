export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/partners", label: "Partners" },
]

export const socials = {
  instagram: "https://www.instagram.com/savehastings",
  linkedin: "https://www.linkedin.com/in/save-hastings-209a46279/",
  email: "contact@savehastings.com",
}

export interface Partner {
  name: string
  /** File in public/partners/. Without one, the partner's name is shown instead. */
  logo?: string
  description?: string
  website?: string
}

export const partners: Partner[] = [
  {
    name: "IDRF",
    logo: "/partners/idrf.webp",
    description: "International humanitarian aid and development.",
    website: "https://idrf.org/",
  },
  {
    name: "Save On Foods",
    logo: "/partners/saveonfoods.webp",
    description: "Western Canadian grocery chain.",
    website: "https://www.saveonfoods.com/",
  },
  {
    name: "Grizzly Cafe",
    logo: "/partners/grizzly.webp",
    description: "Specialty coffee in Surrey.",
    website: "https://grizzlycafe.ca/",
  },
  {
    name: "PDG Dental",
    logo: "/partners/pdg.svg",
    description: "Pediatric dentistry and orthodontics.",
    website: "https://www.pdgdental.com/",
  },
  {
    name: "Taste of Lahore",
    logo: "/partners/tasteoflahore.webp",
    description: "Pakistani restaurant in Surrey.",
    website: "https://tasteoflahoresurrey.ca/",
  },
  {
    name: "Global News",
    logo: "/partners/globalnews.webp",
    description: "National news network.",
    website: "https://globalnews.ca/",
  },
  {
    name: "Uprising Breads Bakery",
    logo: "/partners/uprising.webp",
    description: "Bakery and cafe in East Vancouver.",
    website: "https://uprisingbreads.com/",
  },
  {
    name: "Guildford Smiles",
    logo: "/partners/guildford.webp",
    description: "Family dentistry in Surrey.",
    website: "https://www.guildfordsmilesdentistry.ca/",
  },
  {
    name: "House of Chicken",
    logo: "/partners/house.jpg",
    description: "Biryani, karahi, burgers and wings.",
    website: "https://www.facebook.com/HouseOfChickenCanada/",
  },
  {
    name: "Khyber Chai House",
    logo: "/partners/khyber.webp",
    description: "Pakistani cafe in downtown Vancouver.",
    website: "https://www.khyberchai.com/",
  },
  {
    name: "Langley Dental Centre",
    logo: "/partners/langley.webp",
    description: "Family dental clinic in Langley.",
    website: "https://langleydentist.com/",
  },
  {
    name: "Paragon Roofing",
    logo: "/partners/paragon.webp",
    description: "Roof repair and installation in BC.",
    website: "https://www.paragonroofingbc.ca/",
  },
  {
    name: "Al Barakah Butcher",
  },
  {
    name: "Sabzi Mandi",
    logo: "/partners/sabzi.png",
    description: "Family-owned grocery stores.",
    website: "https://sabzimandicanada.com/",
  },
  {
    name: "Chicken World",
    logo: "/partners/chickenworld.webp",
    description: "Fried chicken and burgers.",
    website: "https://www.chickenworldcanada.com/",
  },
  {
    name: "Uplift Group",
  },
]

export interface TeamMember {
  name: string
  role: string
  image: string
  linkedin?: string
  instagram?: string
}

// One list for the whole team. To add someone, add an entry here and put
// their photo in public/team/. The About page sorts the list by name.
export const team: TeamMember[] = [
  {
    name: "Sumit Virdi",
    role: "Co-Founder",
    image: "/team/sumit.jpg",
    linkedin: "https://www.linkedin.com/in/sumit-s-virdi-a0342720a/",
    instagram: "https://www.instagram.com/s_virdi66",
  },
  {
    name: "Cody Zhu",
    role: "Co-Founder",
    image: "/team/cody.png",
    linkedin: "https://www.linkedin.com/in/cody-zhu-2193aa217/",
    instagram: "https://www.instagram.com/_z.cody",
  },
  {
    name: "Suhaib Al-Nakshabandi",
    role: "Co-Founder",
    image: "/team/suhaib.jpg",
    linkedin: "https://www.linkedin.com/in/suhaib-al-nakshabandi-7274b21b9/",
    instagram: "https://www.instagram.com/suhaib.nak",
  },
  {
    name: "Faisal Al-Nakshabandi",
    role: "Co-Founder",
    image: "/team/faisal.jpg",
    instagram: "https://www.instagram.com/fasooliah",
  },
  { name: "Monir Fathalla", role: "Operations & Strategy", image: "/team/monir.png" },
  { name: "William Zhu", role: "Fundraising", image: "/team/william.jpg" },
  { name: "Mazen Khalil", role: "On-Site Leader", image: "/team/mazen.jpeg" },
  { name: "Nour M.", role: "Digital Content", image: "/team/nour.png" },
]

export const impactStats = [
  {
    number: "350+",
    title: "Meals monthly",
    description: "Meals our volunteers prepare and serve through mobile food services.",
  },
  {
    number: "200+",
    title: "Active volunteers",
    description: "Community members who give their time and skills.",
  },
  {
    number: "8,000+",
    title: "People supported",
    description: "People who have received help through our programs.",
  },
  {
    number: String(partners.length),
    title: "Community partners",
    description: "Organizations and businesses that work with us.",
  },
]
