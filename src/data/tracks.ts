interface Track {
    title: string
    number: string
    description: string
    shortDescription: string
    icon: string
    gradientClass: string
}
 
export const tracks: Track[] = [
    {
        title: "FinTech",
        number: "TRACK #01",
        description:
            "Break free from the ordinary! Our FinTech track empowers you to redefine financial systems. Dive into the world of digital payments, lending, and financial inclusion to create scalable and secure solutions for the future.",
        shortDescription:
            "Reimagine payments, lending, and financial access with secure, scalable FinTech.",
        icon: "finance.svg",
        gradientClass: "gradient-finance",
    },

    {
        title: "AR/VR",
        number: "TRACK #02",
        description:
            "Step into the future! Our AR/VR track invites you to craft immersive experiences and simulations. Explore how augmented and virtual realities can revolutionize industries and redefine human interaction.",
        shortDescription:
            "Design immersive AR/VR experiences that transform learning, work, and play.",
        icon: "ar-vr.svg",
        gradientClass: "gradient-arvr",
    },
    {
        title: "Environmental Sustainability",
        number: "TRACK #03",
        description:
            "Build a sustainable tomorrow! In the Environmental Sustainability track, leverage cutting-edge technology to tackle environmental challenges. Innovate eco-friendly solutions that contribute to a greener, healthier planet.",
        shortDescription:
            "Use tech to tackle climate challenges and build a greener future.",
        icon: "env-sus.svg",
        gradientClass: "gradient-environmental",
    },
    {
        title: "Blockchain and DApps",
        number: "TRACK #04",
        description:
            "Embrace decentralization! The Blockchain and DApps track empowers you to create transparent, secure, and decentralized ecosystems. Dive into smart contracts and blockchain technology to shape the future.",
        shortDescription:
            "Build trustless apps with smart contracts, tokens, and decentralized rails.",
        icon: "ethereum-2.svg",
        gradientClass: "gradient-blockchain",
    },
    {
        title: "IoT and Smart Devices",
        number: "TRACK #05",
        description:
            "Connect the world around you! The IoT and Smart Devices track is your chance to develop intelligent solutions for a seamlessly connected future. Create smart technologies that simplify and enhance everyday life.",
        shortDescription:
            "Prototype smart, connected devices that sense, automate, and react in real time.",
        icon: "iot.svg",
        gradientClass: "gradient-iot",
    },
    {
        title: "Open Innovation",
        number: "TRACK #06",
        description:
            "Innovate without boundaries! The Open Innovation track is your playground to dream big. Collaborate with diverse minds, tackle real-world challenges, and create groundbreaking solutions that defy convention.",
        shortDescription:
            "Solve any real-world problem with bold, cross-domain, open-ended ideas.",
        icon: "open-innovation.svg",
        gradientClass: "gradient-innovation",
    },
  ];
