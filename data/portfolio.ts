export type Project = {
    title: string;
    text: string;
    category: string;
    service: string;
    image: string;
    video?: string;
};

export const projects: Project[] = [
    {
        title: "Left Atrial Appendage Occlusion",
        text: "3D mechanism of action animation illustrating cardiac catheter delivery and atrial appendage closure.",
        category: "Animation",
        service: "mechanism-of-action",
        image: "/images/heart-moa.jpg",
        video: "/images/p1.mp4",
    },
    {
        title: "Artificial Heart Valve Visualization",
        text: "High-detail 3D medical device rendering highlighting valve geometry, fabric cuff, and anatomical placement.",
        category: "Device rendering",
        service: "medical-device-animation",
        image: "/images/device-valve.jpg",
    },
    {
        title: "Thoracic & Diaphragm Anatomy",
        text: "Layered 3D anatomical visualization designed for respiratory and thoracic medical product presentations.",
        category: "Product visualization",
        service: "3d-product-rendering",
        image: "/images/product-anatomy.jpg",
    },
    {
        title: "Coronary Stent Deployment",
        text: "Step-by-step surgical procedure animation demonstrating balloon angioplasty and coronary stent expansion.",
        category: "Surgical",
        service: "surgical-procedure-animation",
        image: "/images/surgical-pci.jpg",
        video: "/images/p1.mp4",
    },
    {
        title: "Urethral Stent Cutaway",
        text: "Precision 3D product rendering pairing an isolated metallic stent view with an anatomical cross-section.",
        category: "Device rendering",
        service: "3d-product-rendering",
        image: "/images/device-stent.jpg",
    },
    {
        title: "Cellular Cytokine Release",
        text: "Microscopic 3D medical animation visualizing immune cell signaling and nanoparticle therapeutic pathways.",
        category: "Animation",
        service: "medical-device-animation",
        image: "/images/animation-cellular.jpg",
        video: "/images/p1.mp4",
    },
];