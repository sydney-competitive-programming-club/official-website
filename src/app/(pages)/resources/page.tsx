import Accordion from "@/app/components/Accordion";

const resources = [
    {
        title: "Problemsets",
        links: [
            {
                name: "Codeforces",
                url: "https://codeforces.com/problemset"
            },
            {
                name: "CSES Problemset",
                url: ""
            },
            {
                name: "OJ.UZ",
                url: "https://oj.uz/problems"
            }
        ]
    },
    {
        title: "Online Contests",
        links: [
            {
                name: "Codeforces",
                url: "https://codeforces.com/contests"
            },
            {
                name: "Atcoder",
                url: "https://atcoder.jp/contests"
            }
        ]
    },
    {
        title: "Guide/Tutorials",
        links: [
            {
                name: "Competitive Programmer's Handbook",
                url: "https://cses.fi/book/book.pdf"
            },
            {
                name: "USACO Guide",
                url: "https://usaco.guide/dashboard"
            },
            {
                name: "CP Algorithms",
                url: "https://cp-algorithms.com/"
            }
        ]
    },
];

const tutorials = [
    {
        id: 0,
        label: "2026 Sem 2 Tutorials",
        toggled: false,
        renderContent: 
            <ol className="list-disc">
                <li className="hover:underline"><a href="https://kiwirafe.github.io/en/scpc-week-5-solutions/">Week 5</a></li>
                <li className="hover:underline"><a href="https://kiwirafe.github.io/en/scpc-week-7-solutions/">Week 7</a></li>
                <li className="hover:underline"><a href="https://kiwirafe.github.io/en/scpc-week-10-solutions/">Week 10</a></li>
            </ol>
    },
    {
        id: 1,
        label: "2027 Sem 1 Tutorials",
        toggled: false,
        renderContent:
            <ol className="list-disc">
                <li>To be continue...</li>
            </ol>
    },
];

export default function Resources() {

    return (
        <div className="px-2 md:px-8 lg:px-50 xl:px-80 m-auto">
            <div className="m-2">
                <p className="p-3">The main strategy to improve in Competitive Programming is to practice! But...</p>
                <h1 className="text-5xl font-bold text-title py-2">Where to PRACTICE ?</h1>
                <div className="px-8 py-5 border rounded-xl max-w-200 flex flex-col md:flex-row gap-8">
                    {resources.map((r, index) => (
                        <div key={index}>
                            <h1 className="text-3xl font-bold text-subtitle">{r.title}</h1>
                            <ul className="list-disc mx-8">
                                {r.links.map((l, i) => (
                                    <li key={i}>
                                        <a 
                                            href={l.url} 
                                            className="hover:font-bold"
                                            target="_blank"
                                        >
                                            {l.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
            <div className="m-2 max-w-200">
                <h1 className="text-4xl font-bold text-title py-2">Check out our weekly session tutorials!</h1>
                <Accordion items={tutorials} keepOthersOpen={false} />
            </div>
        </div>
    );
}
