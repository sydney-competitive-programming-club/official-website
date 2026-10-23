"use client";

import { useState, useEffect } from "react";

interface Tutorial {
    id: number;
    label: string;
    toggled: boolean;
    renderContent: React.ReactNode;
};

export default function Accordion({ 
    items,
    keepOthersOpen
}: {
    items: Tutorial[];
    keepOthersOpen: boolean;
}) {

    const [accordionItems, setAccordionItems] = useState<Tutorial[]>(items);

    useEffect(() => {
        setAccordionItems(
            items.map((item) => ({
                ...item,
                toggled: false
            }))
        );
    }, [items]);

    function handleAccordionToggle(clickedItem: any) {
        let newAccordionItems = accordionItems.map((item) => {

            if (item.id === clickedItem.id) {
                item.toggled = !item.toggled;
            }
            else if (keepOthersOpen) {
                item.toggled = true;
            }
            else {
                item.toggled = false;
            }

            return item;
        });

        setAccordionItems(newAccordionItems);

    }

    return (
        <div className="">
            {accordionItems.map((listItem, index) => (
                <div className={`bg-white border rounded-lg ${listItem.toggled ? '' : ''}`} key={index}>
                    <button className="flex flex-row justify-between w-full cursor-pointer p-2 hover:font-bold" onClick={() => handleAccordionToggle(listItem)}>
                        <p>{listItem.label}</p>
                        <div className="inset-0 font-semibold text-[20px]">{listItem.toggled ? '–' : '+'}</div>
                    </button>

                    <div className={`bg-blue-200 ${listItem.toggled ? '' : 'hidden'}`}>
                        <div className="flex flex-col p-5 ml-2 ">{listItem.renderContent}</div>
                    </div>
                </div>
            ))}
        </div>
    );
}
