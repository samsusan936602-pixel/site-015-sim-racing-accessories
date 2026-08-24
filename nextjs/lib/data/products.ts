export interface ProductVariant {
  id: string;
  title: string;
  price: number;
  available: boolean;
  material: string;
  size: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categorySlug: string;
  images: string[];
  rating: number;
  reviewCount: number;
  reviews: never[];
  sku: string;
  material: string;
  specs: Record<string, string>;
  variants: ProductVariant[];
}

export const allProducts: Product[] = [
  {
    "id": "m6-and-m8-l-bracket",
    "title": "M6 and M8 L-Bracket",
    "description": "One 90 degree angle bracket (L-bracket). One hole is M6, one is hole M8. Used for mounting accessories to the frame. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 4,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-m6andm8lbracket-0.jpg",
      "/products/apexrigworks-m6andm8lbracket-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0001",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m6-and-m8-l-bracket-48280580554905",
        "title": "Black",
        "price": 4,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "m6-and-m8-l-bracket-45882282442905",
        "title": "Silver",
        "price": 4,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Silver"
      }
    ]
  },
  {
    "id": "tr-move-d-box-g5-pivot-point-for-2-actuator-kit",
    "title": "TR Move Pivot Point and Mounting Plate for Motion Rigs",
    "description": "Trak Racer is the Official Simulator Supplier of Alpine F1 Team and Partner of Airbus Aircraft. Trak Racer Stainless Steel Pivot with Base Plate for Aluminium Extrusion Simulators. Includes Bolts and Nuts for Mounting Official Racing Simulator of Alpine F1 Team and Partner of Airbus AircraftIf you're looking to partner with Trak Racer or after a Bulk Order please get in touch.",
    "price": 10,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-trmovedboxg5pivotpointfor2actuatorkit-0.jpg",
      "/products/apexrigworks-trmovedboxg5pivotpointfor2actuatorkit-1.jpg",
      "/products/apexrigworks-trmovedboxg5pivotpointfor2actuatorkit-2.jpg",
      "/products/apexrigworks-trmovedboxg5pivotpointfor2actuatorkit-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0002",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr-move-d-box-g5-pivot-point-for-2-actuator-kit-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "t-nut-for-8mm-t-slot-set-of-40",
    "title": "T Nut for 8mm T-Slot - Pack of 40",
    "description": "Trak Racer High-Quality Carbon Steel Slot Nuts – Trusted by Champions - Pack of 40 - Industrial-Grade M8 T-Nuts - Suitable for 8mm slot/rail - Ballbearing designed T Nut Engineered for performance and precision, Trak Racer’s Spring Nut M8 Slot Nut Set are crafted from high-quality carbon steel with exceptional hardness and long-lasting durability. The external nickel plating of the nut provides superior rust and corrosion resistance, making them ideal for indoor, outdoor, and high-moisture en...",
    "price": 15,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-tnutfor8mmtslotsetof40-0.jpg",
      "/products/apexrigworks-tnutfor8mmtslotsetof40-1.jpg",
      "/products/apexrigworks-tnutfor8mmtslotsetof40-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0003",
    "material": "Aluminum",
    "specs": {
      "Mounting": "T-Slot 4040",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "t-nut-for-8mm-t-slot-set-of-40-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "abs-end-cap-120-x-40mm-2-pcs-pack",
    "title": "120 X 40mm Plastic Extrusion End Cap - Pack of 2",
    "description": "Set of 2 Trak Racer ABS end caps - 120 x 40mm. Suitable for 120mm x 40mm extruded aluminium with 8mm slot. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 15,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-absendcap120x40mm2pcspack-0.jpg",
      "/products/apexrigworks-absendcap120x40mm2pcspack-1.jpg",
      "/products/apexrigworks-absendcap120x40mm2pcspack-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0004",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "abs-end-cap-120-x-40mm-2-pcs-pack-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "abs-end-cap-160-x-40mm-2-pcs-pack",
    "title": "160 X 40mm Plastic Extrusion End Cap - Pack of 2",
    "description": "Set of 2 Trak Racer ABSD end caps - 160 x 40mm. Suitable for 160mm x 40mm extruded aluminium with 8mm slot. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 15,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-absendcap160x40mm2pcspack-0.jpg",
      "/products/apexrigworks-absendcap160x40mm2pcspack-1.jpg",
      "/products/apexrigworks-absendcap160x40mm2pcspack-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0005",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "abs-end-cap-160-x-40mm-2-pcs-pack-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p2000-haptic-bracket",
    "title": "P2000 Haptic bracket",
    "description": "P2000 Haptic bracket. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 15.9,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-p2000hapticbracket-0.jpg",
      "/products/apexrigworks-p2000hapticbracket-1.jpg",
      "/products/apexrigworks-p2000hapticbracket-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0006",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p2000-haptic-bracket-48999602848047",
        "title": "1*Bracket",
        "price": 15.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "1*Bracket"
      },
      {
        "id": "p2000-haptic-bracket-48999602880815",
        "title": "2*Bracket",
        "price": 30.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2*Bracket"
      },
      {
        "id": "p2000-haptic-bracket-48999602913583",
        "title": "3*Bracket",
        "price": 46.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3*Bracket"
      }
    ]
  },
  {
    "id": "spare-corner-bracket-120-x-40mm",
    "title": "TR120S Corner Bracket",
    "description": "TR120S Corner Bracket. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 19,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-sparecornerbracket120x40mm-0.jpg",
      "/products/apexrigworks-sparecornerbracket120x40mm-1.jpg",
      "/products/apexrigworks-sparecornerbracket120x40mm-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0007",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "spare-corner-bracket-120-x-40mm-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "spare-corner-bracket-160-x-40mm",
    "title": "TR1605 Corner Bracket",
    "description": "TR1605 Corner Bracket. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 19,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-sparecornerbracket160x40mm-0.jpg",
      "/products/apexrigworks-sparecornerbracket160x40mm-1.jpg",
      "/products/apexrigworks-sparecornerbracket160x40mm-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0008",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "spare-corner-bracket-160-x-40mm-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-aluminium-profile-headphone-hook-holder",
    "title": "Universal Aluminium Profile Headphone & Steering Wheel Hook Holder",
    "description": "Universal Aluminium Profile Headphone & Steering Wheel Hook Holder. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 19,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-universalaluminiumprofileheadphonehookholder-0.jpg",
      "/products/apexrigworks-universalaluminiumprofileheadphonehookholder-1.jpg",
      "/products/apexrigworks-universalaluminiumprofileheadphonehookholder-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0009",
    "material": "Aluminum",
    "specs": {
      "Mounting": "T-Slot 4040",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "universal-aluminium-profile-headphone-hook-holder-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-multi-function-stalks-for-truck-copy",
    "title": "MOZA Multi-Function Stalks Adapter Plate",
    "description": "Fits Earlier MOZA Wheelbase Models: Designed to fit earlier MOZA R16/21 wheelbase models that lack front mounting holes, enabling seamless installation of the MOZA Multi-function Stalks. Broad Third-party Wheelbase Support: It works with most third-party wheelbases, expanding your setup options. Lightweight, Durable Design: Crafted from high-strength, lightweight aluminum alloy with an integrated one-piece design for durability and performance.",
    "price": 19,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozamultifunctionstalksfortruckcopy-0.jpg",
      "/products/apexrigworks-mozamultifunctionstalksfortruckcopy-1.jpg",
      "/products/apexrigworks-mozamultifunctionstalksfortruckcopy-2.jpg",
      "/products/apexrigworks-mozamultifunctionstalksfortruckcopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0010",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-multi-function-stalks-for-truck-copy-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tr-one-universal-direct-fit-wheel-mount-requires-tr80-nwma",
    "title": "TR-One Wheel Mount Plate Adapter for Asetek Wheelbases — Requires TR-One Base Kit (TR80-NWMA4)",
    "description": "Future-Proof TR One asetek front mount — Plate Only TR-One Direct Drive Wheel Mount Plate — For Asetek Wheelbases The TR-One Direct Drive Wheel Mount Plate offers an adaptable and durable mounting solution for sim racing enthusiasts. Designed with versatility in mind, it supports the range of Asetek direct drive wheelbases, allowing you to upgrade your wheelbase easily without replacing the entire system. Made from 15mm thick, high-grade aluminium, the plate delivers outstanding rigidity and ...",
    "price": 20,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-troneuniversaldirectfitwheelmountrequirestr80nwma-0.jpg",
      "/products/apexrigworks-troneuniversaldirectfitwheelmountrequirestr80nwma-1.jpg",
      "/products/apexrigworks-troneuniversaldirectfitwheelmountrequirestr80nwma-2.jpg",
      "/products/apexrigworks-troneuniversaldirectfitwheelmountrequirestr80nwma-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0011",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr-one-universal-direct-fit-wheel-mount-requires-tr80-nwma-default",
        "title": "One Size",
        "price": 20,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tr8020-4040-swivel-joint-for-8mm-aluminium-extruded-profiles",
    "title": "40x40mm (1.57\" x 1.57\") Flexible Pivot Joint Connector — For 8mm (0.31\") Slot Aluminium Extrusion",
    "description": "40x40mm (1.57\" x 1.57\") Flexible Pivot Joint Connector — For 8mm (0.31\") Slot Aluminium Extrusion. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 25,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-0.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-1.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-2.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-3.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-4.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-5.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-6.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-7.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-8.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-9.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-10.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-11.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-12.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-13.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-14.jpg",
      "/products/apexrigworks-tr80204040swiveljointfor8mmaluminiumextrudedprofiles-15.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0012",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "40mm",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr8020-4040-swivel-joint-for-8mm-aluminium-extruded-profiles-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-flight-base-table-clamp-copy",
    "title": "MOZA Flight Base Mount Adapter",
    "description": "Secure your flight simulation gear with the MOZA Flight Base Mount Adapter, engineered for robust performance within the MOZA Flight ecosystem. This adapter is crafted from a durable 4 mm-thick steel plate, ensuring a wobble-free and stable setup, even during the most intense flight sessions. Perfect for flat surfaces, it pairs seamlessly with suction cups to provide a firm and secure grip on desktops. With dimensions of 220 x 220 x 4 mm, the mount adapter is designed to support a variety of ...",
    "price": 25,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozaflightbasetableclampcopy-0.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy-1.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy-2.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0013",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-flight-base-table-clamp-copy-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-lok",
    "title": "Multi Function L Shaped Bracket(P-LOK)",
    "description": "Dispatched within 3 business days of ordering; transit time 7–8 business days. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 25.9,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-plok-0.jpg",
      "/products/apexrigworks-plok-1.jpg",
      "/products/apexrigworks-plok-2.jpg",
      "/products/apexrigworks-plok-3.jpg",
      "/products/apexrigworks-plok-4.jpg",
      "/products/apexrigworks-plok-5.jpg",
      "/products/apexrigworks-plok-6.jpg",
      "/products/apexrigworks-plok-7.jpg",
      "/products/apexrigworks-plok-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0014",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-lok-default",
        "title": "One Size",
        "price": 25.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-evo-side-mounting-bracket",
    "title": "Simagic EVO Side Mounting Bracket (MB-S)",
    "description": "Simagic EVO Side Mounting Bracket (MB-S). Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 29,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-simagicevosidemountingbracket-0.jpg",
      "/products/apexrigworks-simagicevosidemountingbracket-1.jpg",
      "/products/apexrigworks-simagicevosidemountingbracket-2.jpg",
      "/products/apexrigworks-simagicevosidemountingbracket-3.jpg",
      "/products/apexrigworks-simagicevosidemountingbracket-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0015",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-evo-side-mounting-bracket-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "wheelbase-mounting-bracket-for-simagic-evo",
    "title": "Simagic EVO Side Mounting Bracket (MB-S) – Rigid Mount for Alpha EVO Wheelbases",
    "description": "Universal Simagic Side Mount Bracket set Simagic EVO Side Mounting Bracket (MB-S) — Official Simagic Product The Simagic EVO Side Mounting Bracket (MB-S) is purpose-built to support your Simagic Alpha EVO wheelbase — whether the Sport, 12Nm, or the Pro 18Nm model — with maximum rigidity and flawless alignment. This side-mount bracket ensures a rock-solid installation that eliminates flex, providing consistent force feedback and sharper steering response even under heavy load. Crafted from hig...",
    "price": 29,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-wheelbasemountingbracketforsimagicevo-0.jpg",
      "/products/apexrigworks-wheelbasemountingbracketforsimagicevo-1.jpg",
      "/products/apexrigworks-wheelbasemountingbracketforsimagicevo-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0016",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "wheelbase-mounting-bracket-for-simagic-evo-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "black-aluminium-corner-bracket",
    "title": "40mm (1.57\") Aluminium Corner Bracket & Cap — For 8mm (0.31\") Slot Extrusion Profiles",
    "description": "40mm (1.57\") Aluminium Corner Bracket & Cap — For 8mm (0.31\") Slot Extrusion Profiles. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 29,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-blackaluminiumcornerbracket-0.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-1.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-2.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-3.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-4.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-5.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-6.jpg",
      "/products/apexrigworks-blackaluminiumcornerbracket-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0017",
    "material": "Aluminum",
    "specs": {
      "Mounting": "T-Slot 4040",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "black-aluminium-corner-bracket-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-table-clamp-for-yoke-copy-1",
    "title": "MOZA SRP2 Rear Support Bracket",
    "description": "The MOZA SRP2 Rear Support Bracket enhances stability for SRP2 pedals when used on the floor. It braces the pedal rear against a wall, preventing sliding during intense use for a more controlled and immersive driving experience. Quick to install with included bolts and wrench, the bracket supports lateral adjustment to match pedal spacing, and is crafted from high-strength steel to withstand heavy, repeated use without bending or deformation.",
    "price": 29,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozatableclampforyokecopy1-0.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy1-1.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy1-2.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0018",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-table-clamp-for-yoke-copy-1-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "wheel-mount-for-fanatec-podium-dd1-dd2-direct-drive",
    "title": "Fanatec Direct Drive Side-Mount Bracket – Adjustable Carbon Steel Cockpit Mount",
    "description": "Fanatec Direct Drive Side-Mount Bracket – Adjustable Carbon Steel Cockpit Mount Upgrade your sim racing setup with the Trak Racer adjustable carbon steel side-mount bracket — designed for Fanatec direct drive wheelbases including Podium DD1, DD2, GT DD Pro, CSL DD, Clubsport DD, and Clubsport DD+. Engineered from thick, precision laser-cut carbon steel, this mount delivers unmatched rigidity, long-lasting durability, and precise adjustability for the ultimate driving position. Compatible with...",
    "price": 35,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-0.jpg",
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-1.jpg",
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-2.jpg",
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-3.jpg",
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-4.jpg",
      "/products/apexrigworks-wheelmountforfanatecpodiumdd1dd2directdrive-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0019",
    "material": "Steel",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "wheel-mount-for-fanatec-podium-dd1-dd2-direct-drive-default",
        "title": "One Size",
        "price": 35,
        "available": true,
        "material": "Steel",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-universal-mounting-plate-copy",
    "title": "MOZA mBooster Base Extension Plate",
    "description": "Installing Attach the connector block to the mBooster Active Pedal extension plate using M6X10 screws. Secure the extension plate to the CRP2 Racing Pedals base with M12X20 screws. Precautions The device is not suitable for children under the age of 6, small accessories may pose a choking hazard! Children under 13 should have adult supervision. If you find any abnormality, please stop using it immediately and seek help from MOZA representatives or authorized repair centers. This product use i...",
    "price": 39,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozauniversalmountingplatecopy-0.jpg",
      "/products/apexrigworks-mozauniversalmountingplatecopy-1.jpg",
      "/products/apexrigworks-mozauniversalmountingplatecopy-2.jpg",
      "/products/apexrigworks-mozauniversalmountingplatecopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0020",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-universal-mounting-plate-copy-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-paddles-add-on-kit-copy",
    "title": "MOZA Universal Mounting Plate",
    "description": "Mount both your shifter and handbrake with a single, ambidextrous bracket. Featuring adjustable height and handbrake angle, multiple mounting options—including tabletop, profile rigs, and DIY setups—and broad compatibility with MOZA and select third-party gear, all in a durable steel design. Recommended Usage & Mounting Options The MOZA Universal Mounting Plate offers flexible installation for a wide range of setups. For desktop use: Pair with the MOZA Flight Base Table Clamp (sold separately...",
    "price": 39,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozapaddlesaddonkitcopy-0.jpg",
      "/products/apexrigworks-mozapaddlesaddonkitcopy-1.jpg",
      "/products/apexrigworks-mozapaddlesaddonkitcopy-2.jpg",
      "/products/apexrigworks-mozapaddlesaddonkitcopy-3.jpg",
      "/products/apexrigworks-mozapaddlesaddonkitcopy-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0021",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-paddles-add-on-kit-copy-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p2000-hcb",
    "title": "P2000-HCB Haptic Control Box+Bracket",
    "description": "P2000-HCB Haptic Control Box+Bracket. Premium sim racing wheel stand accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 44.9,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-p2000hcb-0.jpg",
      "/products/apexrigworks-p2000hcb-1.jpg",
      "/products/apexrigworks-p2000hcb-2.jpg",
      "/products/apexrigworks-p2000hcb-3.jpg",
      "/products/apexrigworks-p2000hcb-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0022",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p2000-hcb-47948588876079",
        "title": "1 Bracket + 1 Control Box",
        "price": 44.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "1 Bracket + 1 Control Box"
      },
      {
        "id": "p2000-hcb-47948588908847",
        "title": "2 Bracket + 1 Control Box",
        "price": 60.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2 Bracket + 1 Control Box"
      },
      {
        "id": "p2000-hcb-47948588941615",
        "title": "3 Bracket + 1 Control Box",
        "price": 76.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3 Bracket + 1 Control Box"
      }
    ]
  },
  {
    "id": "mb-a",
    "title": "Mounting Brackets(MB-A)",
    "description": "Hardware Compatibility: Alpha Series Wheelbase, Alpha EVO Wheelbase Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 45,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mba-0.jpg",
      "/products/apexrigworks-mba-1.jpg",
      "/products/apexrigworks-mba-2.jpg",
      "/products/apexrigworks-mba-3.jpg",
      "/products/apexrigworks-mba-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0023",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "mb-a-default",
        "title": "One Size",
        "price": 45,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-evo-front-mounting-bracket",
    "title": "Simagic EVO Front Mounting Bracket (MB-F)",
    "description": "NOTEThe MB-F is not compatible with products that require front-facing installation(e.g., magnetic screens) Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 49,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-simagicevofrontmountingbracket-0.jpg",
      "/products/apexrigworks-simagicevofrontmountingbracket-1.jpg",
      "/products/apexrigworks-simagicevofrontmountingbracket-2.jpg",
      "/products/apexrigworks-simagicevofrontmountingbracket-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0024",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-evo-front-mounting-bracket-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "qr-70-50",
    "title": "QR70/QR50 Quick Release",
    "description": "QR70 for GT1 series & P-325D & P-330R series , QR50 for other series Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 49,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-qr7050-0.jpg",
      "/products/apexrigworks-qr7050-1.jpg",
      "/products/apexrigworks-qr7050-2.jpg",
      "/products/apexrigworks-qr7050-3.jpg",
      "/products/apexrigworks-qr7050-4.jpg",
      "/products/apexrigworks-qr7050-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0025",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "qr-70-50-46148056645935",
        "title": "QR70 Half",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "QR70 Half"
      },
      {
        "id": "qr-70-50-46148056678703",
        "title": "QR50 Half",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "QR50 Half"
      }
    ]
  },
  {
    "id": "copy-of-d-box-g5-bracket-mounts-for-aluminum-profile-type-simulator-frames",
    "title": "D-BOX Gen 5 Motion Actuator Mounting Bracket – Twin Pack for Aluminium Profile Rigs",
    "description": "Trak Racer D-BOX Gen 5 Motion Mounting Bracket (Twin Bracket Set) Trak Racer is the Official Simulator Supplier of the Alpine F1 Team and Partner of Airbus Aircraft. This wide, twin-bracket D-BOX Gen 5 motion actuator mounting kit makes it easy to integrate two sets of D-BOX motion actuators into your Trak Racer aluminium extrusion cockpit for maximum motion coverage and haptic feedback realism. Compatible Racing Simulators Trak Racer Extrusion Frames TR200, TRA, TR160, TR120, TR80S, TR40S, T...",
    "price": 49,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-copyofdboxg5bracketmountsforaluminumprofiletypesimulatorframes-0.jpg",
      "/products/apexrigworks-copyofdboxg5bracketmountsforaluminumprofiletypesimulatorframes-1.jpg",
      "/products/apexrigworks-copyofdboxg5bracketmountsforaluminumprofiletypesimulatorframes-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0026",
    "material": "Aluminum",
    "specs": {
      "Mounting": "T-Slot 4040",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "copy-of-d-box-g5-bracket-mounts-for-aluminum-profile-type-simulator-frames-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-quick-release-adapter",
    "title": "MOZA Quick Release Adapter",
    "description": "Compatibility: All MOZA Bases (Only steering function is supported when using with third-party wheels) Originate from real racing car Quality assurance Aviation-grade aluminum alloy housing *Ship within 60 business days, with estimated delivery in 7-12 business days after the order is shipped.h estimated delivery in 7-12 business days after the order is shipped.",
    "price": 49,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-mozaquickreleaseadapter-0.jpg",
      "/products/apexrigworks-mozaquickreleaseadapter-1.jpg",
      "/products/apexrigworks-mozaquickreleaseadapter-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0027",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-quick-release-adapter-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "vesa-mount",
    "title": "VESA Mounting Plate [75mm/100mm]",
    "description": "DESCRIPTION A strong and sturdy standard VESA Mounting Plate (75mm/100mm) Powder coated in black for the ultimate durability Can support gaming monitors up to 49\" (Ultrawide) Provides stable and steady support for your monitor Includes all the necessary hardware to mount to your Monitor Stand Does not include screws for your specific monitor (normally provided by the monitor manufacturer) SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping out orders i...",
    "price": 49.99,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-vesamount-0.jpg",
      "/products/apexrigworks-vesamount-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0028",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "vesa-mount-38519637475479",
        "title": "Single Unit",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Single Unit"
      },
      {
        "id": "vesa-mount-38519637508247",
        "title": "Set of 3 Units",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Set of 3 Units"
      }
    ]
  },
  {
    "id": "bavariansimtec-adapter-plate",
    "title": "BavarianSimTec Adapter Plate",
    "description": "When do I need the AdapterPlate? -You’ll need an Adapter Plate if you want to combine a Spacer with the Invicta QuickRelease. The AdapterPlate makes a seamless transition from the Invicta QuickRelease PCD (50.8mm) to the PCD of the Spacer (70mm FEATURES BavarianSimTec Adapter Plate (3x) M5 x 12mm (Countersunk Screws)",
    "price": 54.99,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-bavariansimtecadapterplate-0.jpg",
      "/products/apexrigworks-bavariansimtecadapterplate-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0029",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "bavariansimtec-adapter-plate-default",
        "title": "One Size",
        "price": 54.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "bavariansimtec-mounting-plate-5mm",
    "title": "BavarianSimTec Mounting Plate [5mm]",
    "description": "A precision-machined 5mm mounting plate designed for the BavarianSimTec Alpha system. Includes countersunk M5 hardware for a secure, clean fit—ideal for enhancing rigidity and ensuring reliable wheel-base mounting in your sim rig. The BavarianSimTec Mounting Plate can be used on the Alpha [5mm]. FEATURES BavarianSimTec Mounting Plate (3x) M5 x 12mm (Countersunk) (4x) M5 x 10mm",
    "price": 54.99,
    "categorySlug": "wheel-stand-accs",
    "images": [
      "/products/apexrigworks-bavariansimtecmountingplate5mm-0.jpg",
      "/products/apexrigworks-bavariansimtecmountingplate5mm-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-WSA-0030",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Universal",
      "Profile Size": "Standard",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "bavariansimtec-mounting-plate-5mm-default",
        "title": "One Size",
        "price": 54.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "blue-rubber-strip",
    "title": "2m/79\" Blue Rubber Dust/Design Strip – Anti-Slip Protective Edge Trim for Aluminium Profile Sim Rigs",
    "description": "Trak Racer Blue Rubber Strip Protect Your Rig, Reduce Vibration & Improve Grip for Aluminium Profile Cockpits Add both function and style to your simulator with the Trak Racer Blue Rubber Strip—a flexible, high-grip upgrade designed to protect aluminium profile (T-slot) cockpits while enhancing stability and reducing unwanted vibration. This vibrant blue trim not only improves performance but also adds a striking visual accent to your rig. Designed with the same engineering focus found across...",
    "price": 10,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-bluerubberstrip-0.jpg",
      "/products/apexrigworks-bluerubberstrip-1.jpg",
      "/products/apexrigworks-bluerubberstrip-2.jpg",
      "/products/apexrigworks-bluerubberstrip-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0031",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Anti-Slip Pad",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "blue-rubber-strip-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "black-rubber-strip",
    "title": "2m/79\" Black Rubber Dust/Design Strip – Anti-Slip Protective Edge Trim for Aluminium Profile Sim Rigs",
    "description": "Trak Racer Black Rubber Strip Protect Your Rig, Reduce Vibration & Improve Grip for Aluminium Profile Cockpits Enhance the durability, noise resistance, and professional finish of your simulator with the Trak Racer Black Rubber Strip—a simple but essential upgrade for aluminium profile (T-slot) sim racing and flight simulation cockpits. This flexible, high-grip rubber trim helps protect your rig from scratches, reduces vibration, and improves grip for mounted accessories. Designed with the sa...",
    "price": 10,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-blackrubberstrip-0.jpg",
      "/products/apexrigworks-blackrubberstrip-1.jpg",
      "/products/apexrigworks-blackrubberstrip-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0032",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Anti-Slip Pad",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "black-rubber-strip-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-l201",
    "title": "Side Throttle Plate",
    "description": "Side Throttle Plate. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 11.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pl201-0.jpg",
      "/products/apexrigworks-pl201-1.jpg",
      "/products/apexrigworks-pl201-2.jpg",
      "/products/apexrigworks-pl201-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0033",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-l201-default",
        "title": "One Size",
        "price": 11.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-psl",
    "title": "Pedal Stop Collar",
    "description": "Pedal Stop Collar. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 15.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-ppsl-0.jpg",
      "/products/apexrigworks-ppsl-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0034",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-psl-default",
        "title": "One Size",
        "price": 15.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-p1000-optional-rubber-pads-springs-kit-brake-feel-tuning-for-standard-hydraulic-pedals",
    "title": "Simagic P1000 Optional Rubber Pads & Springs Kit – Brake Feel Tuning for Standard & Hydraulic Pedals",
    "description": "The Simagic P1000 Optional Rubber Pads & Springs Kit gives you extended control over your brake pedal feel by offering a wider selection of pad compounds and spring forces. Whether you’re aiming for soft, medium, or firm brake resistance, this tuning kit lets you customise your setup to match your driving style and vehicle dynamics. The kit is compatible with both standard (non-hydraulic) and hydraulic P1000 / P1000i pedal versions. You can mix and match the included rubber pad compounds and ...",
    "price": 17,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagicp1000optionalrubberpadsspringskitbrakefeeltuningforstandardhydraulicpedals-0.jpg",
      "/products/apexrigworks-simagicp1000optionalrubberpadsspringskitbrakefeeltuningforstandardhydraulicpedals-1.jpg",
      "/products/apexrigworks-simagicp1000optionalrubberpadsspringskitbrakefeeltuningforstandardhydraulicpedals-2.jpg",
      "/products/apexrigworks-simagicp1000optionalrubberpadsspringskitbrakefeeltuningforstandardhydraulicpedals-3.jpg",
      "/products/apexrigworks-simagicp1000optionalrubberpadsspringskitbrakefeeltuningforstandardhydraulicpedals-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0035",
    "material": "Rubber",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Spring Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-p1000-optional-rubber-pads-springs-kit-brake-feel-tuning-for-standard-hydraulic-pedals-default",
        "title": "One Size",
        "price": 17,
        "available": true,
        "material": "Rubber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "red-rubber-strip",
    "title": "2m/79\" Red Rubber Dust/Design Strip – Anti-Slip Protective Edge Trim for Aluminium Profile Sim Rigs",
    "description": "Trak Racer Red Rubber Strip Protect Your Rig, Reduce Vibration & Improve Grip for Aluminium Profile Cockpits Add both function and style to your simulator with the Trak Racer Red Rubber Strip—a flexible, high-grip upgrade designed to protect aluminium profile (T-slot) cockpits while enhancing stability and reducing unwanted vibration. This vibrant red trim not only improves performance but also adds a striking visual accent to your rig. Designed with the same engineering focus found across th...",
    "price": 19,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-redrubberstrip-0.jpg",
      "/products/apexrigworks-redrubberstrip-1.jpg",
      "/products/apexrigworks-redrubberstrip-2.jpg",
      "/products/apexrigworks-redrubberstrip-3.jpg",
      "/products/apexrigworks-redrubberstrip-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0036",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Anti-Slip Pad",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "red-rubber-strip-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-p1000-long-throttle-pedal-face",
    "title": "Simagic P1000 Long Throttle Pedal Face(P-L100)",
    "description": "Only compatible with the P1000 pedal Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 24.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagicp1000longthrottlepedalface-0.jpg",
      "/products/apexrigworks-simagicp1000longthrottlepedalface-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0037",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-p1000-long-throttle-pedal-face-default",
        "title": "One Size",
        "price": 24.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-l200",
    "title": "Simagic P2000 Long Throttle Plate (P-L200)",
    "description": "Only compatible with P2000 pedal Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 28.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pl200-0.jpg",
      "/products/apexrigworks-pl200-1.jpg",
      "/products/apexrigworks-pl200-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0038",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-l200-default",
        "title": "One Size",
        "price": 28.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-srp2-rear-support-bracket-copy-1",
    "title": "MOZA CRP2 Full Length Throttle Replacement Plate",
    "description": "Upgrade your CRP2 pedals with this full-length throttle replacement plate, crafted from aerospace-grade aluminum alloy for exceptional durability and stability. Designed to replicate a floor-mounted pedal, it offers a more natural and comfortable foot position, reducing fatigue during long racing sessions. Experience smoother and more precise throttle modulation with the direct and linear control provided by this floor-mounted throttle pedal, enhancing your sim racing experience with a setup ...",
    "price": 29,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy1-0.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy1-1.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy1-2.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0039",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-srp2-rear-support-bracket-copy-1-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-p-ffp-p-sfp-standard-flat-pedal-plate",
    "title": "P1000 P-SFP/P-FFP Standard Flat Pedal Plate",
    "description": "P1000 P-SFP/P-FFP Standard Flat Pedal Plate. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 35,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-0.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-1.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-2.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-3.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-4.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-5.jpg",
      "/products/apexrigworks-simagicpffppsfpstandardflatpedalplate-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0040",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-p-ffp-p-sfp-standard-flat-pedal-plate-50453157904687",
        "title": "P-SFP",
        "price": 35,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "P-SFP"
      },
      {
        "id": "simagic-p-ffp-p-sfp-standard-flat-pedal-plate-50453157937455",
        "title": "P-FFP",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "P-FFP"
      }
    ]
  },
  {
    "id": "simagic-p-hpr-gt-linear-haptic-pedal-reactor",
    "title": "Simagic P-HPR GT Linear Haptic Pedal Reactor",
    "description": "Simagic P-HPR GT Linear Haptic Pedal Reactor. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 39,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-0.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-1.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-2.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-3.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-4.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-5.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-6.jpg",
      "/products/apexrigworks-simagicphprgtlinearhapticpedalreactor-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0041",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-p-hpr-gt-linear-haptic-pedal-reactor-51410009162031",
        "title": "HPR GT*1",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "HPR GT*1"
      },
      {
        "id": "simagic-p-hpr-gt-linear-haptic-pedal-reactor-51410009194799",
        "title": "HPR GT*2",
        "price": 78,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "HPR GT*2"
      },
      {
        "id": "simagic-p-hpr-gt-linear-haptic-pedal-reactor-51410009227567",
        "title": "HPR GT*3",
        "price": 117,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "HPR GT*3"
      },
      {
        "id": "simagic-p-hpr-gt-linear-haptic-pedal-reactor-51410009260335",
        "title": "APS",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "APS"
      }
    ]
  },
  {
    "id": "pedal-heel-plate-for-tr80s-cockpit",
    "title": "Trak Racer TR80S Adjustable Pedal Heel Plate",
    "description": "Engineered for precision control, comfort, and race-ready ergonomics, the Trak Racer TR80S Adjustable Pedal Heel Plate is a must-have upgrade for serious sim racers and motorsport simulation professionals. Designed specifically for compatibility with the Trak Racer TR80S Racing Cockpit, this heel plate provides a stable, supportive platform that enhances pedal feel, braking consistency, and throttle modulation across all racing disciplines. By supporting the driver’s heels in a natural, motor...",
    "price": 39,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pedalheelplatefortr80scockpit-0.jpg",
      "/products/apexrigworks-pedalheelplatefortr80scockpit-1.jpg",
      "/products/apexrigworks-pedalheelplatefortr80scockpit-2.jpg",
      "/products/apexrigworks-pedalheelplatefortr80scockpit-3.jpg",
      "/products/apexrigworks-pedalheelplatefortr80scockpit-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0042",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Adjustable"
    },
    "variants": [
      {
        "id": "pedal-heel-plate-for-tr80s-cockpit-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "pedal-heel-plate-for-tr40s-cockpit",
    "title": "Trak Racer TR40S Adjustable Pedal Heel Plate",
    "description": "Engineered for precision control, comfort, and race-ready ergonomics, the Trak Racer TR40S Adjustable Pedal Heel Plate is a must-have upgrade for serious sim racers and motorsport simulation professionals. Designed specifically for compatibility with the Trak Racer TR40S Racing Cockpit, this heel plate provides a stable, supportive platform that enhances pedal feel, braking consistency, and throttle modulation across all racing disciplines. By supporting the driver’s heels in a natural, motor...",
    "price": 39,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pedalheelplatefortr40scockpit-0.jpg",
      "/products/apexrigworks-pedalheelplatefortr40scockpit-1.jpg",
      "/products/apexrigworks-pedalheelplatefortr40scockpit-2.jpg",
      "/products/apexrigworks-pedalheelplatefortr40scockpit-3.jpg",
      "/products/apexrigworks-pedalheelplatefortr40scockpit-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0043",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Adjustable"
    },
    "variants": [
      {
        "id": "pedal-heel-plate-for-tr40s-cockpit-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-tqa-throttle-module",
    "title": "MOZA TQA Throttle Module",
    "description": "The MOZA TQA Airbus-style throttle module recreates the distinctive detent structure and reverse thrust behavior of the A3X series. With clearly defined tactile detents and authentic ergonomics, it delivers precise and confident throttle control for immersive Airbus flight simulation. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 39,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-mozatqathrottlemodule-0.jpg",
      "/products/apexrigworks-mozatqathrottlemodule-1.jpg",
      "/products/apexrigworks-mozatqathrottlemodule-2.jpg",
      "/products/apexrigworks-mozatqathrottlemodule-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0044",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-tqa-throttle-module-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-tqb-throttle-module",
    "title": "MOZA TQB Throttle Module",
    "description": "The MOZA TQB Boeing-style throttle module offers extended forward travel, a lift-to-arm reverse thrust lever, and a TO/GA button for authentic takeoff and go-around procedures. Designed for precision and realism, it brings true Boeing cockpit functionality to your simulator. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 39,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-mozatqbthrottlemodule-0.jpg",
      "/products/apexrigworks-mozatqbthrottlemodule-1.jpg",
      "/products/apexrigworks-mozatqbthrottlemodule-2.jpg",
      "/products/apexrigworks-mozatqbthrottlemodule-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0045",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "moza-tqb-throttle-module-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-f168",
    "title": "P1000 Heel Stop(P-F168)",
    "description": "P1000 Heel Stop(P-F168). Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 39.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pf168-0.jpg",
      "/products/apexrigworks-pf168-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0046",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-f168-default",
        "title": "One Size",
        "price": 39.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "vnm-pedals-base-plate",
    "title": "VNM Pedals Base plate",
    "description": "This Base plate and Heel-rest add-on allows you to mount your pedals to your sim rig as one whole unit and the addition of a heel-rest gives your feet an anchor point while driving.The Base plate features:An elevated heel-rest with adjustable height and angle made of steel, coated in a layer of static-proof black paint 2 pieces of aluminum profile on which you can freely choose the position of your pedals Mounting holes for the controller box on both sides.",
    "price": 40,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-vnmpedalsbaseplate-0.jpg",
      "/products/apexrigworks-vnmpedalsbaseplate-1.jpg",
      "/products/apexrigworks-vnmpedalsbaseplate-2.jpg",
      "/products/apexrigworks-vnmpedalsbaseplate-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0047",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "vnm-pedals-base-plate-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-f268",
    "title": "P2000 Heel Stop(P-F268)",
    "description": "P2000 Heel Stop(P-F268). Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 44.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pf268-0.jpg",
      "/products/apexrigworks-pf268-1.jpg",
      "/products/apexrigworks-pf268-2.jpg",
      "/products/apexrigworks-pf268-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0048",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-f268-default",
        "title": "One Size",
        "price": 44.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-hpr",
    "title": "Haptic Pedals Reactor",
    "description": "This device needs to be used in conjunction with Accessories Power Supply. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 49,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-phpr-0.jpg",
      "/products/apexrigworks-phpr-1.jpg",
      "/products/apexrigworks-phpr-2.jpg",
      "/products/apexrigworks-phpr-3.jpg",
      "/products/apexrigworks-phpr-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0049",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-hpr-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-haptic-pedals-reactor",
    "title": "Simagic P-HPR Haptic Pedal Reactor System – Professional Haptic Feedback Upgrade for Sim Racing",
    "description": "Unlock a new dimension of realism, control, and racing immersion with the Simagic P-HPR Haptic Pedal Reactor System, a professional haptic feedback solution engineered for competitive sim racers and simulator training environments. Designed to deliver detailed vibration cues that simulate ABS, traction loss, wheel slip, road texture, and brake modulation, the P-HPR system transforms your pedal set into a true motorsport-grade feedback device. Choose from multiple configuration options to matc...",
    "price": 49,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagichapticpedalsreactor-0.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-1.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-2.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-3.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-4.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-5.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-6.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-7.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-8.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-9.jpg",
      "/products/apexrigworks-simagichapticpedalsreactor-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0050",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-haptic-pedals-reactor-44804716724415",
        "title": "Haptic Reactor Only",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Haptic Reactor Only"
      },
      {
        "id": "simagic-haptic-pedals-reactor-44804716757183",
        "title": "Haptic Reactor with Power Supply",
        "price": 72,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Haptic Reactor with Power Supply"
      },
      {
        "id": "simagic-haptic-pedals-reactor-44804716789951",
        "title": "2 Haptic Reactors with Power Supply",
        "price": 121.5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "2 Haptic Reactors with Power Supply"
      },
      {
        "id": "simagic-haptic-pedals-reactor-44804716822719",
        "title": "3 Haptic Reactors with Power Supply",
        "price": 171,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "3 Haptic Reactors with Power Supply"
      }
    ]
  },
  {
    "id": "gcu-bracket-foot-plate",
    "title": "GCU Bracket Foot Plate",
    "description": "In Stock - Ships within 1-2 business days This foot bracket attaches to the bottom of the GCU Stack Bracket and allows the GCU Stack to stand up on a desktop without the need for additional mounting hardware. Please note: The foot plate does not come with the GCU bracket or any avionics components.",
    "price": 49,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-gcubracketfootplate-0.jpg",
      "/products/apexrigworks-gcubracketfootplate-1.jpg",
      "/products/apexrigworks-gcubracketfootplate-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0051",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "gcu-bracket-foot-plate-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-csl-pedals-tuning-kit",
    "title": "Fanatec - CSL Pedals Tuning Kit",
    "description": "Upgrade the appearance and feel of your CSL Pedals with anodised aluminium pedal plates. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 49.99,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-fanateccslpedalstuningkit-0.jpg",
      "/products/apexrigworks-fanateccslpedalstuningkit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0052",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Fanatec",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-csl-pedals-tuning-kit-default",
        "title": "One Size",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-c200",
    "title": "P2000 Carbon Fiber Heel Riser",
    "description": "P2000 Carbon Fiber Heel Riser. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 54.9,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-pc200-0.jpg",
      "/products/apexrigworks-pc200-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0053",
    "material": "Carbon Fiber",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-c200-default",
        "title": "One Size",
        "price": 54.9,
        "available": true,
        "material": "Carbon Fiber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-sim-racing-foot-rest-1",
    "title": "Universal Sim Racing Footrest — Left Foot Rest for Extrusion & Pedal Plate Mounting",
    "description": "Universal Sim Racing Footrest — Left Foot Rest for Extrusion & Pedal Plate Mounting. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 59,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-universalsimracingfootrest1-0.jpg",
      "/products/apexrigworks-universalsimracingfootrest1-1.jpg",
      "/products/apexrigworks-universalsimracingfootrest1-2.jpg",
      "/products/apexrigworks-universalsimracingfootrest1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0054",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "universal-sim-racing-foot-rest-1-default",
        "title": "One Size",
        "price": 59,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-csl-pedal-clutch-kit",
    "title": "Fanatec - CSL Pedal Clutch Kit",
    "description": "Take control of a traditional manual transmission with the CSL Pedals Clutch Kit, the most affordable three-pedal upgrade for the CSL Pedals. Compatible with *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 64.99,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-fanateccslpedalclutchkit-0.jpg",
      "/products/apexrigworks-fanateccslpedalclutchkit-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0055",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Fanatec",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-csl-pedal-clutch-kit-default",
        "title": "One Size",
        "price": 64.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-flight-base-table-clamp-copy-1",
    "title": "MOZA MRP Adjustable Damper",
    "description": "The MOZA MRP Adjustable Damper lets you fine-tune resistance to match aircraft type, from helicopters to heavy airliners, delivering enhanced realism and immersion.",
    "price": 65,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-mozaflightbasetableclampcopy1-0.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy1-1.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy1-2.jpg",
      "/products/apexrigworks-mozaflightbasetableclampcopy1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0056",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Damper",
      "Adjustment": "Adjustable"
    },
    "variants": [
      {
        "id": "moza-flight-base-table-clamp-copy-1-default",
        "title": "One Size",
        "price": 65,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-srh",
    "title": "Sim Ray-Heel Stop",
    "description": "Sim Ray-Heel Stop. Premium sim racing pedal accessories from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 79,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-psrh-0.jpg",
      "/products/apexrigworks-psrh-1.jpg",
      "/products/apexrigworks-psrh-2.jpg",
      "/products/apexrigworks-psrh-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0057",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Heel Plate",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-srh-49000450130223",
        "title": "Standard",
        "price": 79,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simucube-activepedal-brake-pedal-face-plate",
    "title": "Simucube ActivePedal Brake Pedal Face Plate",
    "description": "Improve immersion and ergonomics with adjustable shaft extensions. Position your monitor lower and closer to eye level, while retaining full wireless functionality. Choose one of the extension options, 100 mm or 200 mm, to find your perfect fit. Note! Do not combine multiple extensions to increase extension length. Extending the steering axle over 200mm may cause damage to your wheelbase. FEATURES Improve Your Ergonomics and ViewSimucube 3 shaft extension kit allows you to improve rig ergonom...",
    "price": 84.99,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-0.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-1.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-2.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-3.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-4.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-5.jpg",
      "/products/apexrigworks-simucubeactivepedalbrakepedalfaceplate-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0058",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simucube-activepedal-brake-pedal-face-plate-default",
        "title": "One Size",
        "price": 84.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "heusinkveld-elastomer-kit-ultimate",
    "title": "Heusinkveld Elastomer Kit Ultimate +",
    "description": "DESCRIPTION Do you want to change your brake pedal resistance but you’ve misplaced the elastomers which were supplied with the original product? This kit can be used to replenish your set of elastomers for the Ultimate+ brake pedal as well as the elastomers in the Classic Sim Pedals Ultimate Upgrade Kit. These elastomers cannot be used to replace the green-white rubbers of the Classic Sim Pedals Ultimate. Please note: This kit is not an upgrade. Your Ultimate+ brake pedal is already equipped ...",
    "price": 84.99,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-heusinkveldelastomerkitultimate-0.jpg",
      "/products/apexrigworks-heusinkveldelastomerkitultimate-1.jpg",
      "/products/apexrigworks-heusinkveldelastomerkitultimate-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0059",
    "material": "Fabric",
    "specs": {
      "Compatibility": "Universal",
      "Type": "Elastomer Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "heusinkveld-elastomer-kit-ultimate-default",
        "title": "One Size",
        "price": 84.99,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-p500-2-pedal-set",
    "title": "Simagic P500-2 Dual-Sensor 2-Pedal Set – Load Cell & Hall Brake, Fully Adjustable Throttle",
    "description": "Product Description The Simagic P500-2 Pedal Set delivers entry-level load-cell performance combined with pro-grade adjustability and build quality. This two-pedal set (throttle + brake) features a 100 kg load-cell sensor for the brake and a Hall angle sensor for the throttle, offering both precision braking and smooth throttle control. Built from high-precision CNC die-cast aluminium alloy, the P500-2 is designed for durability and ergonomic flexibility. Pedal angle, spacing, stroke/travel, ...",
    "price": 99,
    "categorySlug": "pedal-accessories",
    "images": [
      "/products/apexrigworks-simagicp5002pedalset-0.jpg",
      "/products/apexrigworks-simagicp5002pedalset-1.jpg",
      "/products/apexrigworks-simagicp5002pedalset-2.jpg",
      "/products/apexrigworks-simagicp5002pedalset-3.jpg",
      "/products/apexrigworks-simagicp5002pedalset-4.jpg",
      "/products/apexrigworks-simagicp5002pedalset-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-PA-0060",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Simagic",
      "Type": "Sensor",
      "Adjustment": "Adjustable"
    },
    "variants": [
      {
        "id": "simagic-p500-2-pedal-set-default",
        "title": "One Size",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "rigmetal-large-logo-sticker",
    "title": "RigMetal Large Logo Sticker",
    "description": "Premium vinyl 11\" x 2.75\" RigMetal large black logo sticker. Designed to fit onto the face of 4080 profile pieces. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 4,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-rigmetallargelogosticker-0.jpg",
      "/products/apexrigworks-rigmetallargelogosticker-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0061",
    "material": "Steel",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Racing Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "rigmetal-large-logo-sticker-default",
        "title": "One Size",
        "price": 4,
        "available": true,
        "material": "Steel",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-sticker",
    "title": "Simagic Sticker",
    "description": "Compatible models: Knob function sticker 1 compatible with Alpha seriesKnob function sticker 2 compatible with Neo series Dispatched within 3 business days of ordering; transit time 7–8 business days.",
    "price": 5,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-simagicsticker-0.jpg",
      "/products/apexrigworks-simagicsticker-1.jpg",
      "/products/apexrigworks-simagicsticker-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0062",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Racing Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-sticker-58152379547951",
        "title": "Knob function sticker 1",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Knob function sticker 1"
      },
      {
        "id": "simagic-sticker-58152379580719",
        "title": "Knob function sticker 2",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Knob function sticker 2"
      },
      {
        "id": "simagic-sticker-58152379613487",
        "title": "Universal button sticker",
        "price": 5,
        "available": true,
        "material": "button sticker",
        "size": "Universal"
      }
    ]
  },
  {
    "id": "m8-socket-head-cap-screws-and-t-nuts-set-of-4",
    "title": "M8 Socket Head Cap Screws and T-Nuts (Set of 4)",
    "description": "A set of four M8 x 16mm socket head cap screws and four M8 T-nuts. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 5,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8socketheadcapscrewsandtnutssetof4-0.jpg",
      "/products/apexrigworks-m8socketheadcapscrewsandtnutssetof4-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0063",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-socket-head-cap-screws-and-t-nuts-set-of-4-45881288491161",
        "title": "Black",
        "price": 5,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "m8-socket-head-cap-screws-and-t-nuts-set-of-4-45881288523929",
        "title": "Silver",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Silver"
      }
    ]
  },
  {
    "id": "tr8020-10-sets-of-screw-and-nut-for-8mm-t-slot",
    "title": "Hex Screw and Nut for 8mm T-Slot - Set of 10 or 20",
    "description": "Trak Racer High-Quality Carbon Steel Slot Nuts – Trusted by Champions Pack of 10 or 20 sets (Hex Screw and T Nut) Industrial-Grade M8 T-Nuts and M8 x 16mm Hex Screws Suitable for 8mm slot/rail Spring (Leaf) Type T-Nut Design Engineered for performance and precision, Trak Racer’s Spring-Loaded M8 Slot Nuts with M8x16 Hex Screws are crafted from high-quality carbon steel with exceptional hardness and long-lasting durability. The external nickel plating of the nut provides superior rust and corr...",
    "price": 10,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-tr802010setsofscrewandnutfor8mmtslot-0.jpg",
      "/products/apexrigworks-tr802010setsofscrewandnutfor8mmtslot-1.jpg",
      "/products/apexrigworks-tr802010setsofscrewandnutfor8mmtslot-2.jpg",
      "/products/apexrigworks-tr802010setsofscrewandnutfor8mmtslot-3.jpg",
      "/products/apexrigworks-tr802010setsofscrewandnutfor8mmtslot-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0064",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr8020-10-sets-of-screw-and-nut-for-8mm-t-slot-45634946597055",
        "title": "10 x Hex Bolts & T Nuts",
        "price": 10,
        "available": true,
        "material": "Aluminum",
        "size": "10 x Hex Bolts & T Nuts"
      },
      {
        "id": "tr8020-10-sets-of-screw-and-nut-for-8mm-t-slot-45634946629823",
        "title": "20 x Hex Bolts & T Nuts",
        "price": 15,
        "available": true,
        "material": "Aluminum",
        "size": "20 x Hex Bolts & T Nuts"
      }
    ]
  },
  {
    "id": "m8-x-30mm-hardened-hex-screws-pack-of-5",
    "title": "M8 x 30mm Hardened Hex Screws - Pack of 5",
    "description": "M8 x 30mm Hardened Hex Screws – Pack of 5 Secure your simulator components with confidence using the Trak Racer M8 x 30mm Hardened Hex Screws. Designed for strength and precision, these high-quality fasteners are manufactured from hardened steel to provide reliable performance when assembling aluminium profile rigs and mounting simulator accessories. The hex head design allows for easy installation with standard hex tools while delivering excellent torque and clamping force. With a 30mm lengt...",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8x30mmhardenedhexscrewspackof5-0.jpg",
      "/products/apexrigworks-m8x30mmhardenedhexscrewspackof5-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0065",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-x-30mm-hardened-hex-screws-pack-of-5-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "flat-screw-m8-20-4pcs-bag-sp-tr80-49",
    "title": "M8 x 20mm Hardened Flat Hex Screws - Pack of 5",
    "description": "M8 x 20mm Hardened Flat Hex Screws – Pack of 5 The Trak Racer M8 x 20mm Hardened Flat Hex Screws are designed for secure, precise fastening across aluminium profile simulator rigs and accessories. Manufactured from high-strength hardened steel, these screws provide excellent durability and reliable clamping force for critical mounting points within your setup. Featuring a flat hex head, these screws sit neatly within compatible mounting points to provide a clean, professional finish while mai...",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-flatscrewm8204pcsbagsptr8049-0.jpg",
      "/products/apexrigworks-flatscrewm8204pcsbagsptr8049-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0066",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "flat-screw-m8-20-4pcs-bag-sp-tr80-49-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "screw-black-aluminium-handle",
    "title": "Set of 2 8mm Screw with Black Aluminium Handle",
    "description": "Set of 2 TR8020 8mm screw, with black aluminium handle for DD mount adjustments and pedal adjustments for TR80 and TR160 cockpits.",
    "price": 19,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-screwblackaluminiumhandle-0.jpg",
      "/products/apexrigworks-screwblackaluminiumhandle-1.jpg",
      "/products/apexrigworks-screwblackaluminiumhandle-2.jpg",
      "/products/apexrigworks-screwblackaluminiumhandle-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0067",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "screw-black-aluminium-handle-default",
        "title": "One Size",
        "price": 19,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "screw-and-nut-for-8mm-t-slot-set-of-10",
    "title": "Hex Bolt and Ball-bearing Nut for 8mm T-Slot - Set of 10 or 20",
    "description": "Trak Racer High-Quality Carbon Steel Slot Ball-bearing Nuts – Trusted by Champions Pack of 10 or 20 sets (Hex Screw and T Nut) Industrial-Grade M8 T-Nuts and M8 x 16mm Hex Screws Suitable for 8mm slot/rail Ball-bearing Type T-Nut Design Engineered for performance and precision, Trak Racer’s Ball-bearing-Loaded M8 Slot Nuts with M8x16 Hex Screws are crafted from high-quality carbon steel with exceptional hardness and long-lasting durability. The external nickel plating of the nut provides supe...",
    "price": 29,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-0.jpg",
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-1.jpg",
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-2.jpg",
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-3.jpg",
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-4.jpg",
      "/products/apexrigworks-screwandnutfor8mmtslotsetof10-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0068",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Bolt-On",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "screw-and-nut-for-8mm-t-slot-set-of-10-45635014164671",
        "title": "10 x Hex Bolts & T Nuts",
        "price": 29,
        "available": true,
        "material": "Aluminum",
        "size": "10 x Hex Bolts & T Nuts"
      },
      {
        "id": "screw-and-nut-for-8mm-t-slot-set-of-10-45635014197439",
        "title": "20 x Hex Bolts & T Nuts",
        "price": 58,
        "available": true,
        "material": "Aluminum",
        "size": "20 x Hex Bolts & T Nuts"
      }
    ]
  },
  {
    "id": "cup-holder",
    "title": "Cup Holder",
    "description": "DESCRIPTION The perfect Cup Holder to hold any beverage while you race intensely Mounts directly to your Advanced SimRacing-brand chassis. Just slide in your profile slot, screw it in and enjoy whatever beverage you want right at your fingertips. We do not recommend using the Cup Holder with a motion or haptic platform WHAT'S INCLUDED Box 1 5\" x 5\" x 5\" 1 x Cup Holder 2 x M5 Screws and matching T-Nuts SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping...",
    "price": 34.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-cupholder-0.jpg",
      "/products/apexrigworks-cupholder-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0069",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Cup Holder",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "cup-holder-default",
        "title": "One Size",
        "price": 34.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "p-stp",
    "title": "Kill Switch(P-STP)",
    "description": "Hardware Compatibility: Alpha Series Wheelbase, Alpha EVO Wheelbase Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 35.9,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-pstp-0.jpg",
      "/products/apexrigworks-pstp-1.jpg",
      "/products/apexrigworks-pstp-2.jpg",
      "/products/apexrigworks-pstp-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0070",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Switch Mount",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "p-stp-default",
        "title": "One Size",
        "price": 35.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-button-caps-and-sticker-set",
    "title": "Fanatec -Button Caps and Sticker Set",
    "description": "Make your Fanatec steering wheel unique with fully customisable button caps. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 39.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-fanatecbuttoncapsandstickerset-0.jpg",
      "/products/apexrigworks-fanatecbuttoncapsandstickerset-1.jpg",
      "/products/apexrigworks-fanatecbuttoncapsandstickerset-2.jpg",
      "/products/apexrigworks-fanatecbuttoncapsandstickerset-3.jpg",
      "/products/apexrigworks-fanatecbuttoncapsandstickerset-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0071",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Racing Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-button-caps-and-sticker-set-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "accessory-kit-for-trak-racer-tr5-including-caster-wheels-drink-holder-and-headphone-hook",
    "title": "Accessory Kit for TR5 – Caster Wheels, Drink Holder & Headphone Hook",
    "description": "Accessory Kit – Caster Wheels, Drink Holder & Headphone Hook for TR5 Racing Simulator Upgrade your TR5 driving and flight simulation rig with this premium bundle designed to enhance mobility, comfort, and everyday convenience for sim racing, driving simulation, and flight simulation enthusiasts. Whether you're pushing through long endurance races or flying extended commercial and military flight sim missions, this accessory kit adds practical features that make your simulator more enjoyable, ...",
    "price": 49,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-0.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-1.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-2.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-3.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-4.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-5.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-6.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-7.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-8.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-9.jpg",
      "/products/apexrigworks-accessorykitfortrakracertr5includingcasterwheelsdrinkholderandheadphonehook-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0072",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Headphone Hanger",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "accessory-kit-for-trak-racer-tr5-including-caster-wheels-drink-holder-and-headphone-hook-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "trak-racer-universal-sim-rig-cup-holder",
    "title": "Universal Sim Rig Cup Holder — Bottle & Cup Mount for Aluminium Profile Cockpits",
    "description": "Universal Sim Rig Cup Holder — Bottle & Cup Mount for Aluminium Profile Cockpits. Premium sim racing cockpit organizers from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 49,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-trakraceruniversalsimrigcupholder-0.jpg",
      "/products/apexrigworks-trakraceruniversalsimrigcupholder-1.jpg",
      "/products/apexrigworks-trakraceruniversalsimrigcupholder-2.jpg",
      "/products/apexrigworks-trakraceruniversalsimrigcupholder-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0073",
    "material": "Aluminum",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Cup Holder",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "trak-racer-universal-sim-rig-cup-holder-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "sparco-belt-pad",
    "title": "Sparco Belt Pad",
    "description": "Special \"Memory Foam\" covered in Alcantara Suede with embroidered Sparco Logo. For use with 2 inch Harnesses. Includes 2 harness pads per package FEATURES Material Alcantara Leather Strap Size Compatibility 2-Inch",
    "price": 59.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-sparcobeltpad-0.jpg",
      "/products/apexrigworks-sparcobeltpad-1.jpg",
      "/products/apexrigworks-sparcobeltpad-2.jpg",
      "/products/apexrigworks-sparcobeltpad-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0074",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Racing Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "sparco-belt-pad-47645878386906",
        "title": "Black",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      },
      {
        "id": "sparco-belt-pad-47645878419674",
        "title": "Blue",
        "price": 59.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Blue"
      },
      {
        "id": "sparco-belt-pad-47645878452442",
        "title": "Red",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Red"
      }
    ]
  },
  {
    "id": "keyboard-and-mouse-trays",
    "title": "Keyboard and Mouse Tray",
    "description": "The small keyboard tray mounts to the side of the rig or monitor stand and includes two pivot joints allowing you to easily move your keyboard where you need it. The large keyboard tray accommodates standard size keyboards and includes three pivot joints for extra stability. Both kits include a mouse tray and hardware for mounting. Dimensions: Small keyboard tray: 36cm x 18cm Large keyboard tray: 50cm x 25cm Mouse tray: 25cm x 20cm Updated Assembly Manual: Small Keyboard Tray Updated Assembly...",
    "price": 99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-keyboardandmousetrays-0.jpg",
      "/products/apexrigworks-keyboardandmousetrays-1.jpg",
      "/products/apexrigworks-keyboardandmousetrays-2.jpg",
      "/products/apexrigworks-keyboardandmousetrays-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0075",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Storage Tray",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "keyboard-and-mouse-trays-46103324491929",
        "title": "Small Keyboard / Black",
        "price": 99,
        "available": true,
        "material": "Keyboard / Black",
        "size": "Small"
      },
      {
        "id": "keyboard-and-mouse-trays-42086353436825",
        "title": "Small Keyboard / Silver",
        "price": 99,
        "available": true,
        "material": "Keyboard / Silver",
        "size": "Small"
      },
      {
        "id": "keyboard-and-mouse-trays-46103324524697",
        "title": "Large Keyboard / Black",
        "price": 124,
        "available": true,
        "material": "Keyboard / Black",
        "size": "Large"
      },
      {
        "id": "keyboard-and-mouse-trays-46103324557465",
        "title": "Large Keyboard / Silver",
        "price": 124,
        "available": true,
        "material": "Keyboard / Silver",
        "size": "Large"
      }
    ]
  },
  {
    "id": "gta-pro-keyboard-mouse-tray",
    "title": "GTA-Pro Keyboard & Mouse Tray",
    "description": "Keyboard and Mouse Tray for GTA-Pro Model Powder coated Color Option Available Single long plate tray design Adjustable angle",
    "price": 99.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-gtaprokeyboardmousetray-0.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-1.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-2.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-3.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-4.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-5.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-6.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-7.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-8.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-9.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-10.jpg",
      "/products/apexrigworks-gtaprokeyboardmousetray-11.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0076",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Storage Tray",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "gta-pro-keyboard-mouse-tray-44565999714586",
        "title": "Majestic Black",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Majestic Black"
      },
      {
        "id": "gta-pro-keyboard-mouse-tray-44565999747354",
        "title": "Diamond Silver",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Diamond Silver"
      },
      {
        "id": "gta-pro-keyboard-mouse-tray-44565999780122",
        "title": "Alpine White",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alpine White"
      }
    ]
  },
  {
    "id": "trak-racer-computer-pc-control-box-shelf-for-trak-racer-tr8-pro-and-alpine-racing-trx",
    "title": "PC Shelf Mount for TR8 PRO, TRX & Porsche 91XTR Racing Simulators",
    "description": "Trak Racer PC Shelf – Premium PC Mount for TR8 PRO, TRX & Porsche 91XTR Racing Simulators The Trak Racer PC Shelf is a premium gaming PC mount built for serious sim racers and flight simulator enthusiasts who demand a rock-solid, rattle-free cockpit. Crafted for strength, stability, and universal compatibility, this PC mount for racing simulators and flight simulators securely holds your gaming PC — even during intense braking, high-speed cornering, and long-haul flight sessions. The shelf in...",
    "price": 119,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-0.jpg",
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-1.jpg",
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-2.jpg",
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-3.jpg",
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-4.jpg",
      "/products/apexrigworks-trakracercomputerpccontrolboxshelffortrakracertr8proandalpineracingtrx-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0077",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Storage Tray",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "trak-racer-computer-pc-control-box-shelf-for-trak-racer-tr8-pro-and-alpine-racing-trx-default",
        "title": "One Size",
        "price": 119,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-podium-kill-switch",
    "title": "Fanatec - Podium Kill Switch",
    "description": "The Podium Kill Switch is designed for use with all Podium Series Direct Drive wheel bases. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 119.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-fanatecpodiumkillswitch-0.jpg",
      "/products/apexrigworks-fanatecpodiumkillswitch-1.jpg",
      "/products/apexrigworks-fanatecpodiumkillswitch-2.jpg",
      "/products/apexrigworks-fanatecpodiumkillswitch-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0078",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Switch Mount",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-podium-kill-switch-default",
        "title": "One Size",
        "price": 119.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "gta-gtsf-keyboard-mouse-tray",
    "title": "GTA™ | GTSF Keyboard Mouse Tray",
    "description": "Keyboard and Mouse Tray for GTA™️ | GTSF Model Powder coated Color Option Available Single long plate tray design Adjustable angle",
    "price": 125.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-gtagtsfkeyboardmousetray-0.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-1.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-2.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-3.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-4.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-5.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-6.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-7.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-8.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-9.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-10.jpg",
      "/products/apexrigworks-gtagtsfkeyboardmousetray-11.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0079",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Storage Tray",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "gta-gtsf-keyboard-mouse-tray-44558558888218",
        "title": "Majestic Black",
        "price": 125.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Majestic Black"
      },
      {
        "id": "gta-gtsf-keyboard-mouse-tray-44565513699610",
        "title": "Diamond Silver",
        "price": 125.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Diamond Silver"
      },
      {
        "id": "gta-gtsf-keyboard-mouse-tray-44565513732378",
        "title": "Alpine White",
        "price": 125.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alpine White"
      }
    ]
  },
  {
    "id": "k50",
    "title": "Advanced Keyboard Tray",
    "description": "The Advanced Keyboard Tray offers seamless access to your keyboard without cluttering your cockpit. Mounting directly to your aluminum profile chassis, it pivots smoothly in and out of position—perfect for quick adjustments between racing and setup. Built from powder-coated steel and aluminum profile bars, it fits most full-size keyboards and features our signature laser-cut ASR logo for a clean, professional finish. FEATURES Direct-to-chassis mounting on aluminum profiles Smooth pivoting act...",
    "price": 179.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-k50-0.jpg",
      "/products/apexrigworks-k50-1.jpg",
      "/products/apexrigworks-k50-2.jpg",
      "/products/apexrigworks-k50-3.jpg",
      "/products/apexrigworks-k50-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0080",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Storage Tray",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "k50-44025430212826",
        "title": "Matte Black (Powder Coat)",
        "price": 179.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Matte Black (Powder Coat)"
      },
      {
        "id": "k50-36803890184343",
        "title": "Infinite Black (Powder Coat)",
        "price": 179.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Infinite Black (Powder Coat)"
      },
      {
        "id": "k50-45826970058970",
        "title": "Custom Color (Powder Coat)",
        "price": 239.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Custom Color (Powder Coat)"
      }
    ]
  },
  {
    "id": "m6-t-nut",
    "title": "M6 Button Head Socket Cap Screws and T-Nuts (Set of 4)",
    "description": "A set of four, M6 x 16mm button head socket cap screws used for mounting accessories such as wheels, pedals, and shifters.",
    "price": 5,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m6tnut-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0081",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m6-t-nut-45998036779161",
        "title": "Black",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Black"
      }
    ]
  },
  {
    "id": "m8-flat-head-cap-screws-and-t-nuts-set-of-4",
    "title": "M8 Flat Head Cap Screws and T-Nuts (Set of 4)",
    "description": "A set of four M8 x 20mm flat head cap screws and four M8 T-nuts. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 5,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8flatheadcapscrewsandtnutssetof4-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0082",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-flat-head-cap-screws-and-t-nuts-set-of-4-default",
        "title": "One Size",
        "price": 5,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "m8-x-25-hex-screws-set-of-6",
    "title": "M8 X 25 Hex Screws - Set of 6",
    "description": "Here we have a great set of M8 X 25mm Hex Screws - Set of 6. A common part for all Trak Racer TR8020 products including sim rigs and monitor stands.",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8x25hexscrewssetof6-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0083",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-x-25-hex-screws-set-of-6-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "m8-x-20-hex-screws-set-of-6",
    "title": "M6 X 20 Hex Screws - Set of 6",
    "description": "Here we have a great set of M8 X 25mm hex screws - Set of 6. A common part (when thick plate is required) for all Trak Racer TR8020 products including sim rigs and monitor stands.",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8x20hexscrewssetof6-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0084",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-x-20-hex-screws-set-of-6-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "m8-flange-nuts-set-of-4",
    "title": "M8 Flange Nuts - Set of 4",
    "description": "Here we have a set of M8 flange nuts - Set of 4. Commonly used on Trak Racer products Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8flangenutssetof4-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0085",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-flange-nuts-set-of-4-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "m8-button-head-hex-screw-set-of-6",
    "title": "M8 Button Head Hex Screw - Set of 6",
    "description": "A set of M8 button head hex screws - Set of 6. Commonly used on Trak Racer TR160 pedal kits. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 15,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8buttonheadhexscrewsetof6-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0086",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-button-head-hex-screw-set-of-6-default",
        "title": "One Size",
        "price": 15,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "m8-x-16mm-counter-sunk-screws-set-of-6",
    "title": "M8 X 16mm Counter Sunk Screws - Set of 6",
    "description": "Here we have a set of M8 X 16mm counter sunk screws - Set of 6. Commonly used on Trak Racer pedal plates Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 29,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-m8x16mmcountersunkscrewssetof6-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0087",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "m8-x-16mm-counter-sunk-screws-set-of-6-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "flat-m8-washers-set-of-20",
    "title": "M8 X 20mm Hex Screws - Set of 20",
    "description": "Here we have a great set of M8 X 20mm Hex Screws - Set of 20. A common part for all Trak Racer TR8020 products including sim rigs and monitor stands.",
    "price": 29,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-flatm8washerssetof20-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0088",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Hardware Kit",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "flat-m8-washers-set-of-20-default",
        "title": "One Size",
        "price": 29,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "premium-sparco-seat-sliders-slide-runners-00493",
    "title": "Premium Sparco Seat Sliders (Slide Runners 00493)",
    "description": "DESCRIPTION The track set also known as sliders, allow seat adjustment front and back. The seat tracks employ a double locking mechanism for increased safety. Ideal when using a motion system to prevent unwanted movement. Sparco Universal Seat Sliders are designed to be mounted in a number of different ways depending on your application. Each bracket system is meticulously designed and made out of durable steel for securing seats safely. Product Line : Sparco Racing Seat Universal fit for all...",
    "price": 199.99,
    "categorySlug": "cockpit-organizers",
    "images": [
      "/products/apexrigworks-premiumsparcoseatsliderssliderunners00493-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CO-0089",
    "material": "Aluminum Alloy",
    "specs": {
      "Mounting": "Freestanding",
      "Type": "Racing Accessory",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "premium-sparco-seat-sliders-slide-runners-00493-default",
        "title": "One Size",
        "price": 199.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "mouse-pad",
    "title": "Mouse Pad Plate",
    "description": "DESCRIPTION A simple mouse pad plate to help you navigate your desktop and games while sitting comfortably in your simulator. Gaming Pad Included! SPECIFICATIONS Mouse pad plate : 8\" x 8\" WHAT'S INCLUDED Box 1 - 10\" x 10\" x 2\" 1 x Mouse pad plate (Steel) 2 x M8 Button Head Screws (12mm) 2 x M8 T-Nuts 1 x Gaming Pad (200x200) COMPATIBILITY Compatible with all Advanced SimRacing-brand chassis SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping out orders...",
    "price": 39.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-mousepad-0.jpg",
      "/products/apexrigworks-mousepad-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0090",
    "material": "Rubber",
    "specs": {
      "Type": "Mouse Pad",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "mouse-pad-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Rubber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-srp2-rear-support-bracket-copy",
    "title": "MOZA Paddles Add- on Kit",
    "description": "Designed for expandability. The MOZA Paddles Add-on module upgrades the CS Pro Wheel with pre-installed mounting points and signal connectors to a six-paddle layout. The additional paddles can be configured for DRS, KERS, or vehicle setting adjustments, giving drivers full control over complex race strategies.",
    "price": 45,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy-0.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy-1.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy-2.jpg",
      "/products/apexrigworks-mozasrp2rearsupportbracketcopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0091",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Cushion",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "moza-srp2-rear-support-bracket-copy-default",
        "title": "One Size",
        "price": 45,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "trak-racer-multi-use-sim-racing-gloves-yellow",
    "title": "Trak Racer Multi-Use Sim Racing Gloves - Yellow",
    "description": "Multi-Use Glove: Motorsports | Karting | Sim Racing | Motocross | BMX | MTB | Trak Racer is the Official Simulator Supplier of Alpine F1 Team and Partner of Airbus Aircraft. Introducing the ultimate multi-use racing gloves from Trak Racer, designed to give you the competitive edge on the track and also protect your wheel grip from rapid wear and tear. Our gloves are made with high-quality materials to provide maximum comfort and protection during intense racing sessions.The gloves are designe...",
    "price": 49,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-0.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-1.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-2.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-3.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-4.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-5.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-6.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesyellow-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0092",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-yellow-42434731245759",
        "title": "S",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "S"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-yellow-42434731278527",
        "title": "M",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-yellow-42434731311295",
        "title": "L",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-yellow-42434731344063",
        "title": "XL",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "XL"
      }
    ]
  },
  {
    "id": "trak-racer-multi-use-sim-racing-gloves-blue",
    "title": "Trak Racer Multi-Use Sim Racing Gloves - Blue",
    "description": "Multi-Use Glove: Motorsports | Karting | Sim Racing | Motocross | BMX | MTB | Trak Racer is the Official Simulator Supplier of Alpine F1 Team and Partner of Airbus Aircraft. Introducing the ultimate multi-use racing gloves from Trak Racer, designed to give you the competitive edge on the track and also protect your wheel grip from rapid wear and tear. Our gloves are made with high-quality materials to provide maximum comfort and protection during intense racing sessions.The gloves are designe...",
    "price": 49,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-0.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-1.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-2.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-3.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-4.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-5.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-6.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblue-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0093",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blue-42434732392639",
        "title": "S",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "S"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blue-42434732425407",
        "title": "M",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blue-42434732458175",
        "title": "L",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blue-42434732490943",
        "title": "XL",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "XL"
      }
    ]
  },
  {
    "id": "trak-racer-multi-use-sim-racing-gloves-blacked-out",
    "title": "Trak Racer Multi-Use Sim Racing Gloves - Blacked Out",
    "description": "Multi-Use Glove: Motorsports | Karting | Sim Racing | Flight Simulation | Motocross | BMX | MTB | Trak Racer is the Official Simulator Supplier of Alpine F1 Team and Partner of Airbus Aircraft. Introducing the ultimate multi-use racing gloves from Trak Racer, designed to give you the competitive edge on the track and also protect your wheel grip from rapid wear and tear. Our gloves are made with high-quality materials to provide maximum comfort and protection during intense racing sessions.Th...",
    "price": 49,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-0.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-1.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-2.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-3.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-4.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesblackedout-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0094",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blacked-out-42501329649855",
        "title": "XL",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "XL"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blacked-out-42501329682623",
        "title": "L",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blacked-out-42501329715391",
        "title": "M",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-blacked-out-42501329748159",
        "title": "S",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "S"
      }
    ]
  },
  {
    "id": "trak-racer-multi-use-sim-racing-gloves-grey-camo",
    "title": "Trak Racer Multi-Use Sim Racing Gloves - Grey Camo",
    "description": "Multi-Use Glove: Motorsports | Karting | Sim Racing | Motocross | BMX | MTB | Trak Racer is the Official Simulator Supplier of Alpine F1 Team and Partner of Airbus Aircraft. Introducing the ultimate multi-use racing gloves from Trak Racer, designed to give you the competitive edge on the track and also protect your wheel grip from rapid wear and tear. Our gloves are made with high-quality materials to provide maximum comfort and protection during intense racing sessions.The gloves are designe...",
    "price": 49,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-0.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-1.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-2.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-3.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-4.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-5.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-6.jpg",
      "/products/apexrigworks-trakracermultiusesimracingglovesgreycamo-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0095",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-grey-camo-42434730164415",
        "title": "S",
        "price": 49,
        "available": true,
        "material": "Fabric",
        "size": "S"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-grey-camo-42434730197183",
        "title": "M",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-grey-camo-42434730229951",
        "title": "L",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "trak-racer-multi-use-sim-racing-gloves-grey-camo-42434730262719",
        "title": "XL",
        "price": 49,
        "available": false,
        "material": "Fabric",
        "size": "XL"
      }
    ]
  },
  {
    "id": "carpet",
    "title": "Carpet",
    "description": "Simagic logoed (186*96CM) Dispatched within 3 business days of ordering; transit time 7–8 business days. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 59.9,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-carpet-0.jpg",
      "/products/apexrigworks-carpet-1.jpg",
      "/products/apexrigworks-carpet-2.jpg",
      "/products/apexrigworks-carpet-3.jpg",
      "/products/apexrigworks-carpet-4.jpg",
      "/products/apexrigworks-carpet-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0096",
    "material": "Fabric",
    "specs": {
      "Type": "Floor Carpet",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "carpet-default",
        "title": "One Size",
        "price": 59.9,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "interior-seams-gloves",
    "title": "Interior Seams Gloves",
    "description": "Dispatched within 3 business days of ordering; transit time 7–8 business days. Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 59.9,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-interiorseamsgloves-0.jpg",
      "/products/apexrigworks-interiorseamsgloves-1.jpg",
      "/products/apexrigworks-interiorseamsgloves-2.jpg",
      "/products/apexrigworks-interiorseamsgloves-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0097",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "interior-seams-gloves-46149241897263",
        "title": "M",
        "price": 59.9,
        "available": true,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "interior-seams-gloves-46149241930031",
        "title": "L",
        "price": 59.9,
        "available": true,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "interior-seams-gloves-46149241962799",
        "title": "XL",
        "price": 59.9,
        "available": true,
        "material": "Fabric",
        "size": "XL"
      },
      {
        "id": "interior-seams-gloves-46149241995567",
        "title": "2XL",
        "price": 59.9,
        "available": true,
        "material": "Fabric",
        "size": "2XL"
      }
    ]
  },
  {
    "id": "mat",
    "title": "GTR Floor Mat",
    "description": "Protect your floor from unsightly blemishes and nasty gouges Anti-slip bottom and synthetic leather on the top Absorb impact, eliminate vibration, and stop carpet fibers Guard against gouges, scrapes and tears in your carpet Dimension: 24 x 62 inch",
    "price": 59.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-mat-0.jpg",
      "/products/apexrigworks-mat-1.jpg",
      "/products/apexrigworks-mat-2.jpg",
      "/products/apexrigworks-mat-3.jpg",
      "/products/apexrigworks-mat-4.jpg",
      "/products/apexrigworks-mat-5.jpg",
      "/products/apexrigworks-mat-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0098",
    "material": "Fabric",
    "specs": {
      "Type": "Floor Mat",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "mat-default",
        "title": "One Size",
        "price": 59.99,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "premium-neoprene-sim-rig-floor-mat",
    "title": "Premium Neoprene Sim Racing Floor Mat",
    "description": "Trak Racer Premium Neoprene Sim Racing Floor Mat The perfect finish for all simulators, the Trak Racer premium neoprene sim rig floor mat adds the finishing touch to your simulator cockpit. Designed to protect your flooring, reduce noise, and keep your cockpit anchored in place, this mat is the ideal companion for any racing simulator or flight simulator setup. Cut to the perfect length for all Trak Racer rigs, this mat features fully embroidered edges with the Trak Racer logo and is made to ...",
    "price": 69,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-premiumneoprenesimrigfloormat-0.jpg",
      "/products/apexrigworks-premiumneoprenesimrigfloormat-1.jpg",
      "/products/apexrigworks-premiumneoprenesimrigfloormat-2.jpg",
      "/products/apexrigworks-premiumneoprenesimrigfloormat-3.jpg",
      "/products/apexrigworks-premiumneoprenesimrigfloormat-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0099",
    "material": "Fabric",
    "specs": {
      "Type": "Floor Mat",
      "Material": "Neoprene",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "premium-neoprene-sim-rig-floor-mat-default",
        "title": "One Size",
        "price": 69,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "exterior-seams-gloves",
    "title": "Exterior Seams Gloves",
    "description": "Exterior Seams Gloves. Premium sim racing rig protection from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 75.9,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-exteriorseamsgloves-0.jpg",
      "/products/apexrigworks-exteriorseamsgloves-1.jpg",
      "/products/apexrigworks-exteriorseamsgloves-2.jpg",
      "/products/apexrigworks-exteriorseamsgloves-3.jpg",
      "/products/apexrigworks-exteriorseamsgloves-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0100",
    "material": "Fabric",
    "specs": {
      "Type": "Gloves",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "exterior-seams-gloves-47968021872943",
        "title": "M",
        "price": 75.9,
        "available": true,
        "material": "Fabric",
        "size": "M"
      },
      {
        "id": "exterior-seams-gloves-47968021905711",
        "title": "L",
        "price": 75.9,
        "available": true,
        "material": "Fabric",
        "size": "L"
      },
      {
        "id": "exterior-seams-gloves-47968021938479",
        "title": "XL",
        "price": 75.9,
        "available": true,
        "material": "Fabric",
        "size": "XL"
      },
      {
        "id": "exterior-seams-gloves-47968021971247",
        "title": "2XL",
        "price": 75.9,
        "available": true,
        "material": "Fabric",
        "size": "2XL"
      }
    ]
  },
  {
    "id": "powerbar-coverplate",
    "title": "Power Bar Cover Plate",
    "description": "DESCRIPTION Hide your Power Bar on your simulator thanks to this beautifully designed Cover Plate Features the Advanced SimRacing official crest for the added good looks Designed with holes for your tie wraps and cable management Your wires will now be hidden for a neat looking simulator all around WHAT'S INCLUDED? Box 1 (Aluminum) 23\" x 9\" x 6\" 1 x Power Bar Cover Plate 4 x M8 Screws (12mm) with matching T-Nuts SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time befo...",
    "price": 79.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-powerbarcoverplate-0.jpg",
      "/products/apexrigworks-powerbarcoverplate-1.jpg",
      "/products/apexrigworks-powerbarcoverplate-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0101",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Dust Cover",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "powerbar-coverplate-default",
        "title": "One Size",
        "price": 79.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-clubsport-magnetic-paddle-module",
    "title": "Fanatec - ClubSport Magnetic Paddle Module",
    "description": "Upgrade to magnetic paddles for the most authentic shifting feel. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 79.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-fanatecclubsportmagneticpaddlemodule-0.jpg",
      "/products/apexrigworks-fanatecclubsportmagneticpaddlemodule-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0102",
    "material": "Magnetic",
    "specs": {
      "Type": "Cushion",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "fanatec-clubsport-magnetic-paddle-module-default",
        "title": "One Size",
        "price": 79.99,
        "available": true,
        "material": "Magnetic",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "premium-sim-rig-floor-mat-with-rgb-light-copy",
    "title": "RGB Neon LED Sim Racing Floor Mat",
    "description": "Trak Racer Premium RGB Neon Racing Simulator Floor Mat The perfect finish for all racing simulators, the Trak Racer premium RGB Neon sim rig floor mat adds the finishing touch to your simulator cockpit. This glow-in-the-dark, colour-cycling LED floor mat is built for sim racers and flight simulator enthusiasts who want their setup to stand out. This mat glows in the dark when turned on and cycles through vibrant RGB colours for an eye-catching, immersive ambient lighting effect — and it looks...",
    "price": 89,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-premiumsimrigfloormatwithrgblightcopy-0.jpg",
      "/products/apexrigworks-premiumsimrigfloormatwithrgblightcopy-1.jpg",
      "/products/apexrigworks-premiumsimrigfloormatwithrgblightcopy-2.jpg",
      "/products/apexrigworks-premiumsimrigfloormatwithrgblightcopy-3.jpg",
      "/products/apexrigworks-premiumsimrigfloormatwithrgblightcopy-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0103",
    "material": "Fabric",
    "specs": {
      "Type": "Floor Mat",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "premium-sim-rig-floor-mat-with-rgb-light-copy-default",
        "title": "One Size",
        "price": 89,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fabric-seat-cushions-for-trak-racer-tr-series-seats-sa-11-sa-12-and-sa-13",
    "title": "Alcantara-Style Replacement Cushion Set for TR Series Bucket Seats",
    "description": "TR Series Alcantara-Style Replacement Cushion Set for Fibreglass Bucket Seats Upgrade the comfort, finish and durability of your Trak Racer seat with the TR Series Alcantara-Style Replacement Cushion Set for Fibreglass Bucket Seats. Designed as a premium replacement pad kit for Trak Racer TR Series seats, this set is ideal for replacing worn, aging or less comfortable original cushions with a more refined race-inspired seating upgrade built for long sim racing sessions. Trimmed in a durable A...",
    "price": 99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-fabricseatcushionsfortrakracertrseriesseatssa11sa12andsa13-0.jpg",
      "/products/apexrigworks-fabricseatcushionsfortrakracertrseriesseatssa11sa12andsa13-1.jpg",
      "/products/apexrigworks-fabricseatcushionsfortrakracertrseriesseatssa11sa12andsa13-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0104",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Cushion",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "fabric-seat-cushions-for-trak-racer-tr-series-seats-sa-11-sa-12-and-sa-13-default",
        "title": "One Size",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "advanced-floor-mat-1",
    "title": "Advanced Floor Mat",
    "description": "Protect your flooring and stabilize your setup with the Advanced SimRacing Anti-Slip Floor Mat. This mat is specifically sized to fit the footprint of ASR-brand SimRacing Chassis, providing a clean and professional look for your racing environment. FEATURES Custom Dimensions for Advanced SimRacing Chassis Anti-Slip Rubber Backing Helps Reduce Noise Absorbs Vibrations SPECIFICATIONS Standard Floor Mat Size: 59\" x 31.5\" (1500 x 800 mm) Large Floor Mat Size: 60\" x 44\" (1525 x 1120 mm)",
    "price": 119.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-advancedfloormat1-0.jpg",
      "/products/apexrigworks-advancedfloormat1-1.jpg",
      "/products/apexrigworks-advancedfloormat1-2.jpg",
      "/products/apexrigworks-advancedfloormat1-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0105",
    "material": "Fabric",
    "specs": {
      "Type": "Floor Mat",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "advanced-floor-mat-1-47560146682074",
        "title": "Standard [59\"x31.5\"]",
        "price": 119.99,
        "available": true,
        "material": "[59\"x31.5\"]",
        "size": "Standard"
      },
      {
        "id": "advanced-floor-mat-1-47560146714842",
        "title": "Large [60\"x44\"]",
        "price": 139.99,
        "available": true,
        "material": "[60\"x44\"]",
        "size": "Large"
      }
    ]
  },
  {
    "id": "simucube-savu-extra-paddle-kit",
    "title": "Simucube Savu Extra Paddle Kit",
    "description": "Simucube Savu extra paddle kit compatible with both sim racing wheel models Simucube Savu Sport and Pro. Upgrade your steering wheel for maximum performance. SPECIFICATIONS Package Weight 0.3kg Package Dimensions 17.8 cm x 12.8 cm x 4.1 cm Compatibility Simucube Savu Sport Simucube Savu Pro In the Box 2× Paddle assemblies Torx wrench 6× Shimming stickers",
    "price": 174.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-simucubesavuextrapaddlekit-0.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-1.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-2.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-3.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-4.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-5.jpg",
      "/products/apexrigworks-simucubesavuextrapaddlekit-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0106",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Cushion",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "simucube-savu-extra-paddle-kit-default",
        "title": "One Size",
        "price": 174.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "advanced-premium-streamdeck-case",
    "title": "Advanced Premium Stream Deck Case",
    "description": "We have designed the ultimate case to mount your Stream Deck MK2 to an aluminium profile chassis. Using bespoke billet parts, high quality brand hardware and rigorously tested to ensure its ease of use and unparalleled stability. Case made from billet 6061-T6 aluminium, anodized black for a sleek look Includes a SmallRig Magic Arm for best reliability and strength Comes with all the necessary mounting hardware Made to fit the Stream Deck MK2 WHAT'S INCLUDED? Box 1 - 9\" x 6\" x 2\" 1 x Streamdec...",
    "price": 199.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-advancedpremiumstreamdeckcase-0.jpg",
      "/products/apexrigworks-advancedpremiumstreamdeckcase-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0107",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Protector",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "advanced-premium-streamdeck-case-default",
        "title": "One Size",
        "price": 199.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-podium-advanced-paddle-module",
    "title": "Fanatec - Podium Advanced Paddle Module",
    "description": "Featuring magnetic shifters and Hall sensors, the Podium Advanced Paddle Module is the ultimate upgrade for your Fanatec steering wheel. Compatible with: *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 229.9,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-fanatecpodiumadvancedpaddlemodule-0.jpg",
      "/products/apexrigworks-fanatecpodiumadvancedpaddlemodule-1.jpg",
      "/products/apexrigworks-fanatecpodiumadvancedpaddlemodule-2.jpg",
      "/products/apexrigworks-fanatecpodiumadvancedpaddlemodule-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0108",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Cushion",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "fanatec-podium-advanced-paddle-module-default",
        "title": "One Size",
        "price": 229.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-mtlp-panel",
    "title": "MOZA MTLP Panel",
    "description": "The MOZA MTLP Panel is a high-fidelity multi-function landing panel, designed for precision control and immersive flight simulation. Modeled after the F/A-18 landing panel, it features an intuitive 25-switch signal layout for seamless aircraft operation. The authentic parking brake lever replicates real fighter jet mechanics, while high-precision Hall sensors ensure smooth, long-lasting performance. With programmable panel lights, telemetry-driven indicators, and modular compatibility with th...",
    "price": 259.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-mozamtlppanel-0.jpg",
      "/products/apexrigworks-mozamtlppanel-1.jpg",
      "/products/apexrigworks-mozamtlppanel-2.jpg",
      "/products/apexrigworks-mozamtlppanel-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0109",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Side Panel",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "moza-mtlp-panel-default",
        "title": "One Size",
        "price": 259.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "advanced-mouse-pad",
    "title": "Advanced Gaming Mouse Pad (200x200)",
    "description": "DESCRIPTION A simple Mouse Pad to be used on your desk or your Advanced SimRacing Mouse Pad Plate. SPECIFICATIONS Mouse Pad Size : 8\" x 8\" WHAT'S INCLUDED Box 1 - 10\" x 10\" x 2\" 1 x Mouse Pad SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping out orders is 5 to 7 business days. This varies depending on the purchased items and our shipping queue. Once the items have shipped, transit time typically take between 2 and 4 business days Please note that all...",
    "price": 29.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-advancedmousepad-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0110",
    "material": "Rubber",
    "specs": {
      "Type": "Mouse Pad",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "advanced-mouse-pad-default",
        "title": "One Size",
        "price": 29.99,
        "available": true,
        "material": "Rubber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "advanced-mouse-pad-large",
    "title": "Advanced Mouse Pad (Large)",
    "description": "DESCRIPTION A simple Mouse Pad to be used on your desk. SPECIFICATIONS Mouse Pad Size : 31\" x 12\" WHAT'S INCLUDED Box 1 - 10\" x 10\" x 2\" 1 x Mouse Pad SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping out orders is 5 to 7 business days. This varies depending on the purchased items and our shipping queue. Once the items have shipped, transit time typically takes between 2 and 4 business days Please note that all large items, such as our SimRacing Chas...",
    "price": 49.99,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-advancedmousepadlarge-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0111",
    "material": "Rubber",
    "specs": {
      "Type": "Mouse Pad",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "advanced-mouse-pad-large-default",
        "title": "One Size",
        "price": 49.99,
        "available": true,
        "material": "Rubber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "gtr-simulator-revolution-pass",
    "title": "GTR Simulator Revolution Pass (Ultimate Experience)",
    "description": "Revolution Pass The ultimate membership for serious enthusiasts, competitive drivers, and simulator addicts who want maximum track time and the most exclusive benefits available. With access to both standard and motion simulators, guest privileges, priority booking opportunities, and premium discounts throughout the center, the Revolution Pass delivers the complete GTR Simulator experience. Benefits ✓ 20 x 30-Minute Racing or Flight Simulator Sessions Per Month ✓ Includes Access to Motion Sim...",
    "price": 399,
    "categorySlug": "rig-protection",
    "images": [
      "/products/apexrigworks-gtrsimulatorrevolutionpass-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-RP-0112",
    "material": "Fabric",
    "specs": {
      "Type": "Protector",
      "Material": "Premium Fabric",
      "Waterproof": "No"
    },
    "variants": [
      {
        "id": "gtr-simulator-revolution-pass-default",
        "title": "One Size",
        "price": 399,
        "available": true,
        "material": "Fabric",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-tr-one-left-or-right-side-handbrake-mount",
    "title": "TR-One Universal Left/Right Side Handbrake Mount",
    "description": "TR-One Universal Left/Right Side Handbrake Mount. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 39,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-0.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-1.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-2.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-3.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-4.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-5.jpg",
      "/products/apexrigworks-universaltroneleftorrightsidehandbrakemount-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0113",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "universal-tr-one-left-or-right-side-handbrake-mount-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "copy-of-handbrake-mount-right-side-mounting",
    "title": "TR-One Right-Side Handbrake Mount for TR8 Pro & Extrusion Rigs",
    "description": "TR-One Right-Side Handbrake Mount for TR8 Pro & Extrusion Rigs. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 39,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-0.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-1.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-2.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-3.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-4.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-5.jpg",
      "/products/apexrigworks-copyofhandbrakemountrightsidemounting-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0114",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "copy-of-handbrake-mount-right-side-mounting-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-clubsport-handbrake-clamp-adapter",
    "title": "Fanatec - ClubSport Handbrake Clamp Adapter",
    "description": "Use the ClubSport Handbrake Clamp Adapter in combination with a ClubSport Shifter Table Clamp (not included) to mount the ClubSport Handbrake to a table vertically or horizontally. The hole pattern and the slotted holes provide adjustability for your preferences. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 39.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-fanatecclubsporthandbrakeclampadapter-0.jpg",
      "/products/apexrigworks-fanatecclubsporthandbrakeclampadapter-1.jpg",
      "/products/apexrigworks-fanatecclubsporthandbrakeclampadapter-2.jpg",
      "/products/apexrigworks-fanatecclubsporthandbrakeclampadapter-3.jpg",
      "/products/apexrigworks-fanatecclubsporthandbrakeclampadapter-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0115",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Fanatec SQ",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-clubsport-handbrake-clamp-adapter-default",
        "title": "One Size",
        "price": 39.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "single-paddle-shifter-module-for-simagic-wheels",
    "title": "Simagic Single Paddle Shifter Module – Left/Right Magnetic Paddle Upgrade",
    "description": "Product Description The Simagic Single Paddle Shifter Module is designed for sim racers who want to add a single high-quality paddle shifter to their Simagic wheel setup. Whether you're racing GT, Formula, or rally sims, this module offers crisp paddle actuation, magnetic return, and durable build quality to enhance your shifting performance. This paddle module mounts easily to compatible Simagic wheels using the designated paddle slot or attachment points. It features magnetic sensor technol...",
    "price": 40,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-0.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-1.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-2.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-3.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-4.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-5.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-6.jpg",
      "/products/apexrigworks-singlepaddleshiftermoduleforsimagicwheels-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0116",
    "material": "Magnetic",
    "specs": {
      "Compatibility": "Simagic DS",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "single-paddle-shifter-module-for-simagic-wheels-default",
        "title": "One Size",
        "price": 40,
        "available": true,
        "material": "Magnetic",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "copy-of-tr-one-gen2-universal-shifter-mount-for-40mm-wide-aluminium-profile",
    "title": "TR-One Gen 2 Universal Shifter Mount for 40mm Aluminium Profile Rigs",
    "description": "TR-One Gen 2 Universal Shifter Mount for 40mm Aluminium Profile Rigs. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 49,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-0.jpg",
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-1.jpg",
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-2.jpg",
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-3.jpg",
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-4.jpg",
      "/products/apexrigworks-copyoftronegen2universalshiftermountfor40mmwidealuminiumprofile-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0117",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "copy-of-tr-one-gen2-universal-shifter-mount-for-40mm-wide-aluminium-profile-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "oversized-shifter-handbrake-mount-for-prosim-jinx-etc",
    "title": "TR-One Oversized Shifter Mount for BDH, Prosim, Simworx & Jinx Shifters",
    "description": "TR-One Oversized Shifter Mount for BDH, Prosim, Simworx & Jinx Shifters. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 49,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-0.jpg",
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-1.jpg",
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-2.jpg",
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-3.jpg",
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-4.jpg",
      "/products/apexrigworks-oversizedshifterhandbrakemountforprosimjinxetc-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0118",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "MME/BDH",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "oversized-shifter-handbrake-mount-for-prosim-jinx-etc-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "240mm-aluminium-profile-side-shifter-handbrake-mount",
    "title": "240mm/9.45\" Aluminium Profile Side Shifter & Handbrake Mount",
    "description": "240mm/9.45\" Aluminium Profile Side Shifter & Handbrake Mount. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 49,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-0.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-1.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-2.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-3.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-4.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-5.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-6.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-7.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-8.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-9.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-10.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-11.jpg",
      "/products/apexrigworks-240mmaluminiumprofilesideshifterhandbrakemount-12.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0119",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "240mm-aluminium-profile-side-shifter-handbrake-mount-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "handbrake-plate",
    "title": "Advanced Handbrake Plate",
    "description": "DESCRIPTION This is a highly compatible accessory that you can attach to your rig to mount your handbrake peripheral without the need of additional aluminum profile All mounting hardware is included Compatible with all Advanced SimRacing-brand chassis SPECIFICATIONS Handbrake Plate size : 9\" x 4.5\" COMPATIBILITY VNM Simulation Shifter V1 MOZA HGP Shifter & HBP Handbrake Heusinkveld Handbrake V1 & V2 Fanatec Handbrake Thrustmaster Sparco Handbrake Simagic DS-8X Shifter WHAT'S INCLUDED? Box 1 -...",
    "price": 54.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-handbrakeplate-0.jpg",
      "/products/apexrigworks-handbrakeplate-1.jpg",
      "/products/apexrigworks-handbrakeplate-2.jpg",
      "/products/apexrigworks-handbrakeplate-3.jpg",
      "/products/apexrigworks-handbrakeplate-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0120",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "handbrake-plate-default",
        "title": "One Size",
        "price": 54.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "simagic-dual-paddle-shifter-module-left-right-magnetic-paddle-upgrade",
    "title": "Simagic Dual Paddle Shifter Module – Left/Right Magnetic Paddle Upgrade",
    "description": "Product Description Experience refined control and rapid gear changes with the Dual Paddle Shifter Module, engineered exclusively for Simagic’s GT Neo and Neo X wheels. This modular shifter bundle includes both shift paddles and dual clutch paddles, ideal for sim racers who demand precision during launches and quick shifts during intense racing. Key Features Compatibility: Designed specifically for Simagic GT Neo and Neo X steering wheels. Shifting & Clutch Support: Comes with standard shift ...",
    "price": 55,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-simagicdualpaddleshiftermoduleleftrightmagneticpaddleupgrade-0.jpg",
      "/products/apexrigworks-simagicdualpaddleshiftermoduleleftrightmagneticpaddleupgrade-1.jpg",
      "/products/apexrigworks-simagicdualpaddleshiftermoduleleftrightmagneticpaddleupgrade-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0121",
    "material": "Magnetic",
    "specs": {
      "Compatibility": "Simagic DS",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "simagic-dual-paddle-shifter-module-left-right-magnetic-paddle-upgrade-default",
        "title": "One Size",
        "price": 55,
        "available": true,
        "material": "Magnetic",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "gta™️-shifter-holder-copy",
    "title": "GTA™ Compact V2 Shifter Holder",
    "description": "Universal Shifter Holder for Sim Racing Cockpits build specific for the GTR Simulator GTAC V2 Compact Foldable Racing Simulator. Upgrade your sim racing setup with the GTR Universal Shifter Mount — engineered for strength, flexibility, and compatibility. Made from rigid steel, this bolt-on holder delivers a rock-solid shifting experience while fitting seamlessly with GTR Compact V2 rigs and most other sim racing cockpits. Adjustable in both height and reach, the mount allows you to place your...",
    "price": 59.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-gtashifterholdercopy-0.jpg",
      "/products/apexrigworks-gtashifterholdercopy-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0122",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "gta™️-shifter-holder-copy-default",
        "title": "One Size",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-gear-shifter-mount-for-alpine-racing-trx-black-copy",
    "title": "Universal Gear Shifter Mount for Alpine Racing TRX – Black",
    "description": "Distance Slider Gear Shift Mount for TRX & Aluminium Extrusion Rigs – Matte Black This rigid gear shift mount sits firmly on the Alpine Racing TRX 2\" steel tube and has a slide function to move the mount forward and back to your perfect position. The Distance Slider mount allows you to fine-tune the mount to the most ergonomic position for you, with pre-drilled mounting points for all major brand shifters including Heusinkveld, DSD, Thrustmaster, Fanatec and more. Colour: Matte Black Compatib...",
    "price": 69,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-0.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-1.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-2.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-3.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-4.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblackcopy-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0123",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "universal-gear-shifter-mount-for-alpine-racing-trx-black-copy-default",
        "title": "One Size",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "trak-racer-handbrake-mount-for-alpine-racing-trx",
    "title": "Handbrake Mount for Trak Racer TRX Simulator",
    "description": "Handbrake Mount for Trak Racer TRX Simulator. Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 69,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-trakracerhandbrakemountforalpineracingtrx-0.jpg",
      "/products/apexrigworks-trakracerhandbrakemountforalpineracingtrx-1.jpg",
      "/products/apexrigworks-trakracerhandbrakemountforalpineracingtrx-2.jpg",
      "/products/apexrigworks-trakracerhandbrakemountforalpineracingtrx-3.jpg",
      "/products/apexrigworks-trakracerhandbrakemountforalpineracingtrx-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0124",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "trak-racer-handbrake-mount-for-alpine-racing-trx-default",
        "title": "One Size",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-gear-shifter-mount-for-alpine-racing-trx-blue-1",
    "title": "Universal Gear Shifter Mount for Alpine Racing TRX – Blue",
    "description": "Distance Slider Gear Shift Mount for TRX & Aluminium Extrusion Rigs – Alpine Formula One Blue This rigid gear shift mount sits firmly on the Alpine Racing TRX 2\" steel tube and has a slide function to move the mount forward and back to your perfect position. The Distance Slider mount allows you to fine-tune the mount to the most ergonomic position for you, with pre-drilled mounting points for all major brand shifters including Heusinkveld, DSD, Thrustmaster, Fanatec and more. Colour: Alpine F...",
    "price": 69,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-0.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-1.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-2.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-3.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-4.jpg",
      "/products/apexrigworks-universalgearshiftermountforalpineracingtrxblue1-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0125",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "universal-gear-shifter-mount-for-alpine-racing-trx-blue-1-default",
        "title": "One Size",
        "price": 69,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "gta-shifter-holder",
    "title": "GTA™ Shifter Holder",
    "description": "GTA™️ Model Gear shifter add on Powder coated frame color Can be used for attach flight stick Height and distance adjustable",
    "price": 74.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-gtashifterholder-0.jpg",
      "/products/apexrigworks-gtashifterholder-1.jpg",
      "/products/apexrigworks-gtashifterholder-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0126",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "gta-shifter-holder-44588365971738",
        "title": "Majestic Black",
        "price": 74.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Majestic Black"
      },
      {
        "id": "gta-shifter-holder-44588366004506",
        "title": "Diamond Silver",
        "price": 74.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Diamond Silver"
      },
      {
        "id": "gta-shifter-holder-44588366037274",
        "title": "Alpine White",
        "price": 74.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Alpine White"
      }
    ]
  },
  {
    "id": "tr-one-short-drifting-shifter-mount-with-240mm-profile-mount-black",
    "title": "TR-One Universal Shifter Mount for Drift/Short-Throw Shifters (240mm Profile)",
    "description": "TR-One Universal Shifter Mount for Drift/Short-Throw Shifters (240mm Profile). Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 79,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-troneshortdriftingshiftermountwith240mmprofilemountblack-0.jpg",
      "/products/apexrigworks-troneshortdriftingshiftermountwith240mmprofilemountblack-1.jpg",
      "/products/apexrigworks-troneshortdriftingshiftermountwith240mmprofilemountblack-2.jpg",
      "/products/apexrigworks-troneshortdriftingshiftermountwith240mmprofilemountblack-3.jpg",
      "/products/apexrigworks-troneshortdriftingshiftermountwith240mmprofilemountblack-4.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0127",
    "material": "Aluminum",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr-one-short-drifting-shifter-mount-with-240mm-profile-mount-black-default",
        "title": "One Size",
        "price": 79,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "additional-side-peripheral-with-brackets-copy",
    "title": "580mm Side Chassis Peripheral Support NO Shifter Mount (Black)",
    "description": "580mm Side Chassis Peripheral Support NO Shifter Mount (Black). Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 89,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-additionalsideperipheralwithbracketscopy-0.jpg",
      "/products/apexrigworks-additionalsideperipheralwithbracketscopy-1.jpg",
      "/products/apexrigworks-additionalsideperipheralwithbracketscopy-2.jpg",
      "/products/apexrigworks-additionalsideperipheralwithbracketscopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0128",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "additional-side-peripheral-with-brackets-copy-default",
        "title": "One Size",
        "price": 89,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "tr-gen-2-shifter-mount-and-side-chassis-support-with-support-plate-for-tr120s",
    "title": "TR-One Gen 2 Shifter Mount with Side Chassis Support Plate",
    "description": "Shifter Mount & Side Chassis Support with hardware TR Gen 2 Shifter Mount & Side Chassis Support The TR Gen 2 Shifter Mount and Side Chassis Support is an anodised black additional side support mount with brackets, featuring a pre-drilled Trak Racer Gen 2 Shifter Mount. Add this support to any Trak Racer aluminium sim rig or other DIY T-slot sim rig — it's also suitable for adding flight sim mounts and other attachments that need additional profile real estate. Since 2008, Trak Racer has engi...",
    "price": 99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-trgen2shiftermountandsidechassissupportwithsupportplatefortr120s-0.jpg",
      "/products/apexrigworks-trgen2shiftermountandsidechassissupportwithsupportplatefortr120s-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0129",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "tr-gen-2-shifter-mount-and-side-chassis-support-with-support-plate-for-tr120s-default",
        "title": "One Size",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "left-right-side-shifter-handbrake-upgrade-kit-black",
    "title": "TR-One Shifter & Handbrake Side-Mount Upgrade Kit (Left/Right)",
    "description": "TR-One Shifter & Handbrake Side-Mount Upgrade Kit (Left/Right). Premium sim racing shifter & handbrake mounts from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-0.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-1.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-2.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-3.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-4.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-5.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-6.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-7.jpg",
      "/products/apexrigworks-leftrightsideshifterhandbrakeupgradekitblack-8.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0130",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "left-right-side-shifter-handbrake-upgrade-kit-black-default",
        "title": "One Size",
        "price": 99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "shifter-plate-generation-2",
    "title": "Shifter & Handbrake Plate [Generation 2]",
    "description": "Shifter & Handbrake Plate Set: Designed for a dual peripheral setupShifter / Handbrake Plate: Designed for a single peripheral setup - Shifter OR HandbrakeUpgrade Kit: Designed for users with a single peripheral (either a handbrake or shifter) to upgrade to a dual peripheral setup Our newly designed Shifter Plate & Shifter Plate Set sit directly on top of the shifter arm allowing for a simpler and sturdier installation as well as bringing the shifter closer to the seat for a more optimized po...",
    "price": 149.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-shifterplategeneration2-0.jpg",
      "/products/apexrigworks-shifterplategeneration2-1.jpg",
      "/products/apexrigworks-shifterplategeneration2-2.jpg",
      "/products/apexrigworks-shifterplategeneration2-3.jpg",
      "/products/apexrigworks-shifterplategeneration2-4.jpg",
      "/products/apexrigworks-shifterplategeneration2-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0131",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "shifter-plate-generation-2-46364836036826",
        "title": "Shifter & Handbrake Plate Set / Matte Black",
        "price": 149.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Shifter & Handbrake Plate Set / Matte Black"
      },
      {
        "id": "shifter-plate-generation-2-47840075022554",
        "title": "Shifter & Handbrake Plate Set / Infinite Black",
        "price": 149.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Shifter & Handbrake Plate Set / Infinite Black"
      },
      {
        "id": "shifter-plate-generation-2-47840075055322",
        "title": "Shifter & Handbrake Plate Set / Custom Color",
        "price": 249.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Shifter & Handbrake Plate Set / Custom Color"
      },
      {
        "id": "shifter-plate-generation-2-46364836069594",
        "title": "Shifter / Handbrake Plate / Matte Black",
        "price": 69.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Shifter / Handbrake Plate / Matte Black"
      }
    ]
  },
  {
    "id": "fanatec-clubsport-shifter-table-clamp",
    "title": "Fanatec - ClubSport Shifter Table Clamp",
    "description": "Clamping system allows for endless height adjustments when connected to the ClubSport Shifter’s T-slot rails. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 49.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-fanatecclubsportshiftertableclamp-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0132",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Fanatec SQ",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-clubsport-shifter-table-clamp-default",
        "title": "One Size",
        "price": 49.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "option-set-284732-switch-5",
    "title": "Shifter & Handbrake Mount",
    "description": "Shifter & Handbrake Mount Compatible with the following Models GTA GTA Revolution GTM Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 59.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-optionset284732switch5-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0133",
    "material": "Aluminum Alloy",
    "specs": {
      "Compatibility": "Universal",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "option-set-284732-switch-5-48345933185306",
        "title": "Majestic Black",
        "price": 59.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Majestic Black"
      },
      {
        "id": "option-set-284732-switch-5-48345933218074",
        "title": "Diamond Silver",
        "price": 59.99,
        "available": false,
        "material": "Aluminum Alloy",
        "size": "Diamond Silver"
      }
    ]
  },
  {
    "id": "fanatec-clubsport-shifter-carbon-knobs-kit",
    "title": "Fanatec - ClubSport Shifter Carbon Knobs Kit",
    "description": "Add matte carbon gear knobs to your ClubSport Shifter SQ for that high-performance racing aesthetic. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 79.99,
    "categorySlug": "shifter-mounts",
    "images": [
      "/products/apexrigworks-fanatecclubsportshiftercarbonknobskit-0.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-SM-0134",
    "material": "Carbon Fiber",
    "specs": {
      "Compatibility": "Fanatec SQ",
      "Mount Type": "T-Slot",
      "Adjustment": "Fixed"
    },
    "variants": [
      {
        "id": "fanatec-clubsport-shifter-carbon-knobs-kit-default",
        "title": "One Size",
        "price": 79.99,
        "available": true,
        "material": "Carbon Fiber",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "10-set-of-cable-management-clips",
    "title": "Cable Management Clip & Tie Set (10 Clips + 10 Ties) for 8mm Slot Extrusion Profiles",
    "description": "Cable Management Clip & Tie Set (10 Clips + 10 Ties) for 8mm Slot Extrusion Profiles. Premium sim racing cable management from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 10,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-10setofcablemanagementclips-0.jpg",
      "/products/apexrigworks-10setofcablemanagementclips-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0135",
    "material": "Aluminum",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "10-set-of-cable-management-clips-default",
        "title": "One Size",
        "price": 10,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-mtq-throttle-quadrant-copy",
    "title": "MOZA Table Clamp For Yoke",
    "description": "Secure your flight simulation setup with the Table Clamp for Yoke. Designed for stability and easy installation, this durable clamp ensures your yoke stays firmly in place, providing an immersive and realistic flying experience.",
    "price": 25,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-mozamtqthrottlequadrantcopy-0.jpg",
      "/products/apexrigworks-mozamtqthrottlequadrantcopy-1.jpg",
      "/products/apexrigworks-mozamtqthrottlequadrantcopy-2.jpg",
      "/products/apexrigworks-mozamtqthrottlequadrantcopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0136",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "moza-mtq-throttle-quadrant-copy-default",
        "title": "One Size",
        "price": 25,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "adapter",
    "title": "Peripheral Adapter",
    "description": "Peripheral Adapter. Premium sim racing cable management from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 29.9,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-adapter-0.jpg",
      "/products/apexrigworks-adapter-1.jpg",
      "/products/apexrigworks-adapter-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0137",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "adapter-default",
        "title": "One Size",
        "price": 29.9,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cable-management-clips",
    "title": "Cable Management Clips [10-Pack]",
    "description": "DESCRIPTION A pack of 10 cable management clips that will help you get rid of all your loose cables and optimize the look of your simulator Simply insert the clips in the aluminum extrusion and turn them 90 degrees. You'll then be able to insert your cables to finalize your setup. WHAT'S INCLUDED? Box 1 - 5\" x 5\" x 5\" 10 x Cable management clips SHIPPING AND LEAD TIME We ship from Montreal in Canada Our typical lead time before shipping out orders is 5 to 7 business days. This varies dependin...",
    "price": 29.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-cablemanagementclips-0.jpg",
      "/products/apexrigworks-cablemanagementclips-1.jpg",
      "/products/apexrigworks-cablemanagementclips-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0138",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "cable-management-clips-default",
        "title": "One Size",
        "price": 29.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "table-clamp",
    "title": "MOZA Table Clamp",
    "description": "High-intensity steel Multi-angle adjustment Suitable for various desks Multiple uses Applicable products: MOZA R5 & R9 & R12 *Ship within 60 business days, with estimated delivery in 7-12 business days after the order is shipped. business days after the order is shipped.",
    "price": 39,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-tableclamp-0.jpg",
      "/products/apexrigworks-tableclamp-1.jpg",
      "/products/apexrigworks-tableclamp-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0139",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "table-clamp-default",
        "title": "One Size",
        "price": 39,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "airlink-wireless-hotspot",
    "title": "Simagic AirLink Wireless Hotspot",
    "description": "High-bandwidth low-latency wireless connection for MagicDash 4 Display Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 45,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-airlinkwirelesshotspot-0.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-1.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-2.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-3.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-4.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-5.jpg",
      "/products/apexrigworks-airlinkwirelesshotspot-6.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0140",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "airlink-wireless-hotspot-default",
        "title": "One Size",
        "price": 45,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "universal-dual-lock-seat-slider-kit-1",
    "title": "Universal Dual-Lock Seat Slider Kit — 110mm (4.33\") Adjustable Seat Rail for Sim Racing",
    "description": "Universal Dual-Lock Seat Slider Kit — 110mm (4.33\") Adjustable Seat Rail for Sim Racing. Premium sim racing cable management from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 49,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-universalduallockseatsliderkit1-0.jpg",
      "/products/apexrigworks-universalduallockseatsliderkit1-1.jpg",
      "/products/apexrigworks-universalduallockseatsliderkit1-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0141",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "universal-dual-lock-seat-slider-kit-1-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-trucking-bundle-copy-1",
    "title": "MOZA Clamp for Truck Wheel",
    "description": "Elevate your driving sim experience with the Clamp for Truck Wheel, engineered with robust high-strength steel for unparalleled durability. With versatile adjustments from 0 to 75 degrees and easy installation options, it’s the perfect fit for any rig within the MOZA ecosystem, ensuring a secure and immersive drive every time.",
    "price": 49,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-mozatruckingbundlecopy1-0.jpg",
      "/products/apexrigworks-mozatruckingbundlecopy1-1.jpg",
      "/products/apexrigworks-mozatruckingbundlecopy1-2.jpg",
      "/products/apexrigworks-mozatruckingbundlecopy1-3.jpg",
      "/products/apexrigworks-mozatruckingbundlecopy1-4.jpg",
      "/products/apexrigworks-mozatruckingbundlecopy1-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0142",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "moza-trucking-bundle-copy-1-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-tsw-wheel-clamp-ship-in-march-2024",
    "title": "MOZA TSW Wheel Clamp",
    "description": "Made of high-strength steel with a hard-wearing black finish. High clamping force For desktops up to 60mm thick *Ship within 60 business days, with estimated delivery in 7-12 business days after the order is shipped.ed.",
    "price": 49,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-mozatswwheelclampshipinmarch2024-0.jpg",
      "/products/apexrigworks-mozatswwheelclampshipinmarch2024-1.jpg",
      "/products/apexrigworks-mozatswwheelclampshipinmarch2024-2.jpg",
      "/products/apexrigworks-mozatswwheelclampshipinmarch2024-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0143",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "moza-tsw-wheel-clamp-ship-in-march-2024-default",
        "title": "One Size",
        "price": 49,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "moza-table-clamp-for-yoke-copy",
    "title": "MOZA Flight Base Table Clamp",
    "description": "The MOZA Flight Base Table Clamp is engineered for both stability and versatility, making it an essential addition to your flight simulation setup. Crafted from high-strength steel with a 5mm thick plate, it guarantees a secure and wobble-free experience. The adjustable C-clamp allows for flexible mounting options—whether on top of your desk or suspended underneath—fitting desktops up to 70mm thick. Designed specifically to support the AB9 FFB Base, this clamp adapts to your unique setup, pro...",
    "price": 59,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-mozatableclampforyokecopy-0.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy-1.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy-2.jpg",
      "/products/apexrigworks-mozatableclampforyokecopy-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0144",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "moza-table-clamp-for-yoke-copy-default",
        "title": "One Size",
        "price": 59,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-csl-dd-table-clamp",
    "title": "Fanatec - CSL DD Table Clamp",
    "description": "Complimenting the design of the CSL DD and Gran Turismo DD Pro, you can securely clamp the wheel base to a desk or table. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 69.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-fanateccslddtableclamp-0.jpg",
      "/products/apexrigworks-fanateccslddtableclamp-1.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0145",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "fanatec-csl-dd-table-clamp-default",
        "title": "One Size",
        "price": 69.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "pedal-slider-kit-for-trak-racer-tr160-and-tr120",
    "title": "Quick-Adjust Dual Locking Pedal Slider System — For Trak Racer Extrusion Pedal Mounting Plates",
    "description": "Quick-Adjust Dual Locking Pedal Slider System — For Trak Racer Extrusion Pedal Mounting Plates. Premium sim racing cable management from Apex Rig Works. Designed for precision fit and motorsport-grade durability.",
    "price": 99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-0.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-1.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-2.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-3.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-4.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-5.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-6.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-7.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-8.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-9.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracertr160andtr120-10.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0146",
    "material": "Aluminum",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "pedal-slider-kit-for-trak-racer-tr160-and-tr120-default",
        "title": "One Size",
        "price": 99,
        "available": true,
        "material": "Aluminum",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "g-profile-18",
    "title": "18\" G-Profile Cable Management Mount",
    "description": "DESCRIPTION The next generation of premium cable management has arrived. We have designed a bespoke aluminum extrusion profile specifically designed to complement our chassis and make the sim racing world a less messy place. These bad boys are predrilled and slotted, allowing you to install the G-Profile, place your cables and push it flush for a seamless and minimalist look. Available in 2 different dimensions, they will bring your cable management game to new heights. *18\" G-Profile does no...",
    "price": 99.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-gprofile18-0.jpg",
      "/products/apexrigworks-gprofile18-1.jpg",
      "/products/apexrigworks-gprofile18-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0147",
    "material": "Aluminum",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "g-profile-18-45949878042842",
        "title": "Matte Black / Single Unit",
        "price": 99.99,
        "available": true,
        "material": "Aluminum",
        "size": "Matte Black / Single Unit"
      },
      {
        "id": "g-profile-18-45949879451866",
        "title": "Matte Black / Duo-Pack",
        "price": 139.99,
        "available": true,
        "material": "Aluminum",
        "size": "Matte Black / Duo-Pack"
      },
      {
        "id": "g-profile-18-45949878075610",
        "title": "Infinite Black / Single Unit",
        "price": 99.99,
        "available": true,
        "material": "Aluminum",
        "size": "Infinite Black / Single Unit"
      },
      {
        "id": "g-profile-18-45949879484634",
        "title": "Infinite Black / Duo-Pack",
        "price": 139.99,
        "available": true,
        "material": "Aluminum",
        "size": "Infinite Black / Duo-Pack"
      }
    ]
  },
  {
    "id": "g-profile-6-duo-pack",
    "title": "6\" G-Profile Cable Management Mount [2-Pack]",
    "description": "DESCRIPTION The next generation of premium cable management has arrived. We have designed a bespoke aluminum extrusion profile specifically designed to complement our chassis and make the sim racing world a less messy place. These bad boys are predrilled and slotted, allowing you to install the G-Profile, place your cables and push it flush for a seamless and minimalist look. Available in 2 different dimensions, they will bring your cable management game to new heights. *18\" G-Profile does no...",
    "price": 99.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-gprofile6duopack-0.jpg",
      "/products/apexrigworks-gprofile6duopack-1.jpg",
      "/products/apexrigworks-gprofile6duopack-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0148",
    "material": "Aluminum",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "g-profile-6-duo-pack-45949871030490",
        "title": "Matte Black",
        "price": 99.99,
        "available": true,
        "material": "Aluminum",
        "size": "Matte Black"
      },
      {
        "id": "g-profile-6-duo-pack-45949871063258",
        "title": "Infinite Black",
        "price": 99.99,
        "available": true,
        "material": "Aluminum",
        "size": "Infinite Black"
      },
      {
        "id": "g-profile-6-duo-pack-45949871096026",
        "title": "Custom Color",
        "price": 119.99,
        "available": true,
        "material": "Aluminum",
        "size": "Custom Color"
      }
    ]
  },
  {
    "id": "moza-racing-table-clamp-for-tsw-truck-wheel",
    "title": "MOZA Racing Table Clamp for TSW Truck Wheel",
    "description": "DESCRIPTION Elevate your driving sim experience with the Clamp for Truck Wheel, engineered with robust high-strength steel for unparalleled durability. With versatile adjustments from 0 to 75 degrees and easy installation options, it’s the perfect fit for any rig within the MOZA ecosystem, ensuring a secure and immersive drive every time. High-Strength Steel Build: Crafted entirely from 4-6mm thick high-strength steel, ensuring unmatched sturdiness and durability for long-lasting performance....",
    "price": 99.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-mozaracingtableclampfortswtruckwheel-0.jpg",
      "/products/apexrigworks-mozaracingtableclampfortswtruckwheel-1.jpg",
      "/products/apexrigworks-mozaracingtableclampfortswtruckwheel-2.jpg",
      "/products/apexrigworks-mozaracingtableclampfortswtruckwheel-3.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0149",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "moza-racing-table-clamp-for-tsw-truck-wheel-default",
        "title": "One Size",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "cammus-table-clamp",
    "title": "CAMMUS Table Clamp",
    "description": "Metal Material Pitch Angle Adjustable Can be mounted on Cockpit Compatible with C5, C12 and LP8 Engineered for sim racing enthusiasts who demand precision and reliability from every component on their rig.",
    "price": 99.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-cammustableclamp-0.jpg",
      "/products/apexrigworks-cammustableclamp-1.jpg",
      "/products/apexrigworks-cammustableclamp-2.jpg",
      "/products/apexrigworks-cammustableclamp-3.jpg",
      "/products/apexrigworks-cammustableclamp-4.jpg",
      "/products/apexrigworks-cammustableclamp-5.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0150",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "cammus-table-clamp-default",
        "title": "One Size",
        "price": 99.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "pedal-slider-kit-for-trak-racer-fs3-and-rs6",
    "title": "Quick-Adjust Pedal Slider System for RS6, TR8 PRO & FS3 Cockpits",
    "description": "Trak Racer Quick-Adjust Pedal Slider System for RS6, TR8 Pro & FS3 Pedal mounting plate and side brackets sold separately. Instant Pedal Position Adjustment for the Perfect Driving Setup Transform your simulator experience with the Trak Racer Quick-Adjust Pedal Slider System, engineered specifically for the RS6, TR8 Pro and FS3 cockpit range. Designed to provide smooth front-to-back pedal adjustment in seconds, this upgrade allows drivers of different heights and preferences to achieve their ...",
    "price": 109,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-0.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-1.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-2.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-3.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-4.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-5.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-6.jpg",
      "/products/apexrigworks-pedalsliderkitfortrakracerfs3andrs6-7.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0151",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Organizer",
      "Mounting": "Universal",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "pedal-slider-kit-for-trak-racer-fs3-and-rs6-default",
        "title": "One Size",
        "price": 109,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  },
  {
    "id": "fanatec-clubsport-dd-table-clamp",
    "title": "Fanatec - ClubSport DD Table Clamp",
    "description": "Thanks to its metal construction, the ClubSport DD Table Clamp is super strong and stable. *Usually ship within 14 business days, with estimated delivery in 3-7 business days after the order is shipped",
    "price": 134.99,
    "categorySlug": "cable-management",
    "images": [
      "/products/apexrigworks-fanatecclubsportddtableclamp-0.jpg",
      "/products/apexrigworks-fanatecclubsportddtableclamp-1.jpg",
      "/products/apexrigworks-fanatecclubsportddtableclamp-2.jpg"
    ],
    "rating": 0,
    "reviewCount": 0,
    "reviews": [],
    "sku": "ARW-CM-0152",
    "material": "Aluminum Alloy",
    "specs": {
      "Type": "Clip/Clamp",
      "Mounting": "Clip-On",
      "Reusability": "Permanent"
    },
    "variants": [
      {
        "id": "fanatec-clubsport-dd-table-clamp-default",
        "title": "One Size",
        "price": 134.99,
        "available": true,
        "material": "Aluminum Alloy",
        "size": "Standard"
      }
    ]
  }
];

export const categories = [
  {
    "slug": "wheel-stand-accs",
    "name": "Wheel Stand Accessories"
  },
  {
    "slug": "pedal-accessories",
    "name": "Pedal Accessories"
  },
  {
    "slug": "cockpit-organizers",
    "name": "Cockpit Organizers"
  },
  {
    "slug": "rig-protection",
    "name": "Rig Protection"
  },
  {
    "slug": "shifter-mounts",
    "name": "Shifter & Handbrake Mounts"
  },
  {
    "slug": "cable-management",
    "name": "Cable Management"
  }
];
