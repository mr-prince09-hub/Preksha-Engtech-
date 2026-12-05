const blogPosts = [
  {
    id: 1,
    slug: 'what-is-cnc-turning',
    title: 'What is CNC Turning? A Guide to the Machining Process',
    category: 'CNC Machining',
    excerpt: 'CNC turning is a machining process where a cutting tool removes material from a rotating workpiece to create cylindrical components.',
    date: '2024-12-15',
    image: '/images/cnc-turning.svg',
    content: '<p>CNC turning is a subtractive manufacturing process...</p><p>In CNC turning, the workpiece is held in a chuck and rotated at high speed while a cutting tool moves along the axis to remove material and create the desired shape.</p><h2>How CNC Turning Works</h2><p>The process begins with a digital design file that is converted into machine instructions (G-code). The CNC lathe follows these instructions to position the cutting tool precisely and remove material from the rotating workpiece.</p><h2>Common CNC Turned Components</h2><p>CNC turning is used to produce shafts, pins, bushings, couplings, connectors, and various cylindrical or conical components used across manufacturing industries.</p>'
  },
  {
    id: 2,
    slug: 'vmc-machining-explained',
    title: 'VMC Machining Explained: 3 Axis vs 4 Axis',
    category: 'VMC Machining',
    excerpt: 'Understanding the differences between 3 axis and 4 axis VMC machining and when each is most suitable.',
    date: '2024-11-28',
    image: '/images/vmc-3-axis.svg',
    content: '<p>VMC (Vertical Machining Center) machines are versatile CNC machines used for precision milling, drilling, and cutting operations.</p><h2>3 Axis VMC</h2><p>A 3 axis VMC moves the cutting tool along three linear axes: X, Y, and Z. This configuration handles most standard machining operations including face milling, drilling, and contouring.</p><h2>4 Axis VMC</h2><p>A 4 axis VMC adds a rotary axis (typically the A-axis), allowing the workpiece to rotate during machining. This enables machining on multiple sides without manual repositioning.</p>'
  },
  {
    id: 3,
    slug: 'custom-component-manufacturing-process',
    title: 'How Custom Component Manufacturing Works',
    category: 'Manufacturing',
    excerpt: 'From drawing to finished component — a look at how custom machined parts are manufactured.',
    date: '2024-11-10',
    image: '/images/custom-components.svg',
    content: '<p>Custom component manufacturing involves producing parts according to specific drawings and specifications provided by the customer.</p><h2>The Process</h2><p>It starts with reviewing the technical drawing, understanding the dimensions, tolerances, and material requirements. The appropriate machining process is then selected based on the component geometry.</p>'
  },
  {
    id: 4,
    slug: 'materials-used-in-cnc-machining',
    title: 'Common Materials Used in CNC Machining',
    category: 'Components',
    excerpt: 'An overview of materials frequently machined using CNC turning and VMC processes.',
    date: '2024-10-22',
    image: '/images/vmc-4-axis.svg',
    content: '<p>CNC machining works with a wide range of materials including metals, plastics, and composites.</p><h2>Common Metals</h2><p>Mild steel, stainless steel, aluminium, brass, copper, and various alloy steels are commonly machined materials.</p>'
  },
  {
    id: 5,
    slug: 'prototype-vs-production-machining',
    title: 'Prototype vs Production Machining: Key Differences',
    category: 'Manufacturing',
    excerpt: 'Understanding the key differences between prototype machining and production job work.',
    date: '2024-10-05',
    image: '/images/prototype-production.svg',
    content: '<p>Prototype machining and production machining serve different purposes in the manufacturing cycle.</p><h2>Prototype Machining</h2><p>Prototype machining focuses on producing one or a few components to validate a design before committing to production volumes.</p><h2>Production Machining</h2><p>Production machining involves manufacturing components in defined quantities with consistent quality and repeatability.</p>'
  },
  {
    id: 6,
    slug: 'importance-of-precision-in-machining',
    title: 'Why Precision Matters in CNC & VMC Machining',
    category: 'CNC Machining',
    excerpt: 'Precision is fundamental to CNC and VMC machining — here is why it matters for component quality.',
    date: '2024-09-18',
    image: '/images/about.png',
    content: '<p>Precision in machining refers to the ability to consistently produce components that meet specified dimensional tolerances.</p><h2>Impact on Component Quality</h2><p>Components that do not meet their specified tolerances may not fit, function, or perform as intended in their application.</p>'
  }
];

export default blogPosts;
