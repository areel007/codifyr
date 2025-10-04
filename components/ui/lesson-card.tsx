import generateRandomHexColor from "@/utils/color-generator";
import Link from "next/link";

interface LessonCardProps {
    title: string;
    href: string;
    time: number;
}

export const LessonCard = ({ title, href, time }: LessonCardProps) => {

    const color = `${generateRandomHexColor()}`;

    return <Link href={{ pathname: href, query: { color } }} className={`p-[20px] inline-block w-full rounded-md`} style={{ backgroundColor: color }}>
        <p className="capitalize text-lg">{title}</p>
        <p>{time} mins read</p>
        <p>{generateRandomHexColor()}</p>
    </Link>;
};