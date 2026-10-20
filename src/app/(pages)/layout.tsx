import Header from "@/app/components/Header";

export default function PageLayout({ children }: LayoutProps<"/">) {
    return (
        <>
            <Header />
            <div className="min-h-full flex flex-col p-10">
                {children}
            </div>
        </>
    );
}

