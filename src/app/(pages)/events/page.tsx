import Image from 'next/image';
// import placeholder_image from "$/assets/placeholder_image.jpeg";

export default function Events() {
    return (
        <>
            <div className="flex flex-col gap-10">
                <div className="border">
                    <h1 className="font-bold text-4xl">Leaderboard</h1>
                    <div className="border">
                        <h1>place holder</h1>
                    </div>
                </div>
                <div className="border">
                    <h1 className="font-bold text-4xl">Upcoming events</h1>
                    <Image
                        src="/assets/placeholder_image.jpeg"
                        alt="Logo with about"
                        width={500}
                        height={500}
                        className="w-100 h-auto"
                        loading="eager"
                    />
                </div>
                <div className="border">
                    <h1 className="font-bold text-4xl">Past events</h1>
                </div>
            </div>
        </>
    );
}
