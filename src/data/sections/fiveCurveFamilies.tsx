import { type ReactElement } from "react";
import { StackLayout } from "@/components/layouts";
import { Block } from "@/components/templates";
import { EditableH2, EditableParagraph } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

export const fiveCurveFamiliesBlocks: ReactElement[] = [
    <StackLayout key="layout-five-curves-heading" maxWidth="xl">
        <Block id="five-curves-heading" padding="md">
            <EditableH2 id="h2-five-curves-heading" blockId="five-curves-heading">
                Five Curves, Five Shapes
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-five-curves-setup" maxWidth="xl">
        <Block id="five-curves-setup" padding="sm">
            <EditableParagraph id="para-five-curves-setup" blockId="five-curves-setup">
                A straight line is only one of the shapes an equation can draw. Multiply x by itself, as in x times
                x, and the graph bends into a valley. Multiply it by itself again, x times x times x, and the left
                hand side dives instead of rising. Put x up in the power, as in 2 to the power of x, and the graph
                barely moves at first and then bolts. Put x underneath, as in 1 divided by x, and the graph falls
                away and flattens out forever without ever touching the axes. It is tempting to file all four of
                those under the same word, curvy, but they do not behave alike at all.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <Block key="five-curves-visual" id="five-curves-visual">
        <VisualOptionCards
            blockId="five-curves-visual"
            cards={[
                {
                    id: "five-curves-one-grid",
                    title: "Five curves on one grid, with a bar for each curve's height at the same x",
                    looks:
                        "Imagine one grid carrying all five graphs at once in five different colours, all setting off from near the same corner. A single upright ruler slides left and right across them, and beside the grid five bars grow and shrink to show how high each curve has reached where the ruler is standing.",
                    manipulate:
                        "Slide the upright ruler across the grid and compare how tall each of the five bars becomes at the same x",
                    reveals:
                        "At the very same x the five curves sit at wildly different heights, so they are not variations of one curve.",
                    targetsMisconception: "Any curved graph is basically the same kind of curve",
                    paradigm: "comparison",
                    recommended: true,
                    secondView: {
                        shows: "Five bars, one per family, each as tall as that curve's y value at the ruler's position",
                        role: "complementary",
                        syncedBy: "curveCompareX, plus a shared hover highlight linking each curve to its own bar",
                    },
                },
                {
                    id: "five-climbers-tower",
                    title: "Five Roblox characters climbing a tower, each one moved by a different rule",
                    looks:
                        "Imagine five characters lined up at the bottom of a tall tower, each one climbing under a different rule: one steady, one squared, one cubed, one doubling, one reciprocal. A clock handle at the base can be wound forward and back, and every climber slides to the height its rule gives at that moment, leaving a faint trail on the wall behind it.",
                    manipulate:
                        "Wind the clock handle forward and back and watch the five climbers spread apart on the tower",
                    reveals:
                        "The five rules start out close together and then separate dramatically, each in its own characteristic way.",
                    paradigm: "temporal",
                },
                {
                    id: "place-the-five-dots",
                    title: "An empty grid with five loose dots waiting to be placed at x = 3",
                    looks:
                        "Imagine a grid marked with a single vertical line at x = 3 and five loose coloured dots resting at the bottom, one labelled for each family. The grid is otherwise empty, so nothing gives the answer away until the dots are dropped onto the line.",
                    manipulate:
                        "Drag each dot up the x = 3 line to the height they think that family reaches, then release to see the true curve drawn through it",
                    reveals:
                        "Most guesses bunch the curves together, and the real heights of 3, 9, 27, 8 and one third are much further apart than expected.",
                    targetsMisconception: "Any curved graph is basically the same kind of curve",
                    paradigm: "prediction",
                },
            ]}
        />
    </Block>,

    <StackLayout key="layout-five-curves-insight" maxWidth="xl">
        <Block id="five-curves-insight" padding="sm">
            <EditableParagraph id="para-five-curves-insight" blockId="five-curves-insight">
                At x = 4 the straight line has reached 4, the squared curve 16, the cubed curve 64, and the
                doubling curve 16 as well. Keep going to x = 10 and the line is still only at 10 while the doubling
                curve has passed a thousand. Same corner, same single step to the right, five completely different
                destinations. And every one of those shapes has a number in front of it waiting to be changed, which
                is where things get interesting.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
