export interface Setup {
    id: string;
    title: string;
    author: string;
    image: string;
    downloads: number;
    description:string;
    config:string;
    tags: string[];
}

export const setups: Setup[] = [
    {
        id: "spidey",
        title: "spidey",
        author: "fahim",
        image: "/setups/spiderman-themed.webp",
        description:"Spider-man themed Paper",
        config:"/configs/spidey.json",
        downloads: 124,
        tags: ["Minimal", "Dark"],
    },
    {
        id: "soft-focus",
        title: "Soft Focus",
        description:"Spider-man themed Paper",
        config:"/configs/spidey.json",
        author: "ryuk",
        image: "/setups/spiderman-themed.webp",
        downloads: 87,
        tags: ["Minimal", "Light"],
    },
    {
        id: "terminal",
        title: "Terminal",
        description:"Spider-man themed Paper",
        config:"/configs/spidey.json",
        author: "someone",
        image: "/setups/spiderman-themed.webp",
        downloads: 213,
        tags: ["Dark", "Custom"],
    },
    {
        id: "mono",
        title: "Monochrome",
        description:"Spider-man themed Paper",
        config:"/configs/spidey.json",
        author: "alex",
        image: "/setups/spiderman-themed.webp",
        downloads: 56,
        tags: ["Minimal"],
    },
];