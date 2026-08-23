import { type ReactElement } from "react";
import { StackLayout } from "@/components/layouts";
import { Block } from "@/components/templates";
import { EditableH2, EditableParagraph } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

export const linearCoefficientBlocks: ReactElement[] = [
    <StackLayout key="layout-linear-coefficient-heading" maxWidth="xl">
        <Block id="linear-coefficient-heading" padding="md">
            <EditableH2 id="h2-linear-coefficient-heading" blockId="linear-coefficient-heading">
                The Number in Front of x
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-linear-coefficient-setup" maxWidth="xl">
        <Block id="linear-coefficient-setup" padding="sm">
            <EditableParagraph id="para-linear-coefficient-setup" blockId="linear-coefficient-setup">
                Start with the simplest rule there is: y is some number times x. Think of that number as your Roblox
                walkspeed, and x as the seconds ticking by. Take y = 2x. After 1 second you have gone 2 squares,
                after 2 seconds 4 squares, after 3 seconds 6 squares. Plot those three points and they line up
                perfectly, climbing two squares up for every one square across. Now the question worth arguing
                about: swap that 2 for a 4, and does the whole line lift upward, or does it do something else
                entirely?
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <Block key="linear-coefficient-visual" id="linear-coefficient-visual">
        <VisualOptionCards
            blockId="linear-coefficient-visual"
            cards={[
                {
                    id: "predict-the-tilt",
                    title: "A straight line through the corner, with a faint copy students swing themselves",
                    looks:
                        "Imagine a grid with a teal line climbing from the corner where the axes cross. A faint second line lies over it, and it can be swung around that corner like the hand of a clock while the teal line stays put underneath as a reference.",
                    manipulate:
                        "Swing the faint line to where they think the graph goes when the number in front of x is doubled, then let go to see the real line appear",
                    reveals:
                        "Doubling the number tilts the line steeper about the corner. It does not lift the whole line upward.",
                    targetsMisconception: "A bigger coefficient just shifts the whole graph up",
                    paradigm: "prediction",
                    recommended: true,
                },
                {
                    id: "two-runners-track",
                    title: "Two Roblox runners on the same track, each drawing its own distance line",
                    looks:
                        "Imagine two characters running along a straight track, one lane above the other, with a grid beside them drawing a line for each runner. Speeding one of them up makes its line lean over further while the other line stays exactly where it was, ready to be compared against.",
                    manipulate:
                        "Drag one runner along its lane to change its speed, and compare the two lines that result",
                    reveals:
                        "The faster runner's line leans over more steeply from the very same corner, while the slower one stays flatter.",
                    paradigm: "comparison",
                    secondView: {
                        shows: "A distance-against-time grid drawing one line per runner, with the current second marked on both",
                        role: "complementary",
                        syncedBy: "linearFastSpeed, plus a shared hover highlight linking each runner to its own line",
                    },
                },
                {
                    id: "staircase-of-steps",
                    title: "A staircase of equal steps with a straight line drawn through its corners",
                    looks:
                        "Imagine a grid with a small staircase climbing away from the corner. Every step goes one square across and the same number of squares up, and a straight line is drawn through the corners of the steps as they are laid down.",
                    manipulate:
                        "Drag the top of one step to make it taller or shorter, and every other step matches it as the line redraws",
                    reveals:
                        "The number in front of x is simply how far the line climbs for each single square across.",
                    paradigm: "constructivist",
                },
            ]}
        />
    </Block>,

    <StackLayout key="layout-linear-coefficient-insight" maxWidth="xl">
        <Block id="linear-coefficient-insight" padding="sm">
            <EditableParagraph id="para-linear-coefficient-insight" blockId="linear-coefficient-insight">
                Notice what did not move. The line still starts at the very same corner, because when x is zero, any
                number times zero is still zero. Only the tilt changed. So the number in front of x is a steepness
                control, not a lift control. Which raises a bigger question: does that number do the same job when x
                is squared, or cubed, or sitting underneath a one?
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
