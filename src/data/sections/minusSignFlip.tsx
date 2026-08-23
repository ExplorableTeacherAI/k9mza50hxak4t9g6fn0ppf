import { type ReactElement } from "react";
import { StackLayout } from "@/components/layouts";
import { Block } from "@/components/templates";
import { EditableH2, EditableParagraph } from "@/components/atoms";
import { VisualOptionCards } from "@/components/organisms";

export const minusSignFlipBlocks: ReactElement[] = [
    <StackLayout key="layout-minus-sign-heading" maxWidth="xl">
        <Block id="minus-sign-heading" padding="md">
            <EditableH2 id="h2-minus-sign-heading" blockId="minus-sign-heading">
                Flipping with a Minus Sign
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-minus-sign-setup" maxWidth="xl">
        <Block id="minus-sign-setup" padding="sm">
            <EditableParagraph id="para-minus-sign-setup" blockId="minus-sign-setup">
                A minus sign looks like the smallest change you could possibly make to an equation. It is not. Take
                y = 2x, where x = 3 gives y = 6. Now write y = negative 2x, and that same x = 3 gives negative 6.
                Every height the graph had above the axis becomes exactly the same distance below it. The graph does
                not shrink and it does not slide sideways, so the real question is what a whole curve looks like
                once every one of its points has been sent to the other side.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <Block key="minus-sign-visual" id="minus-sign-visual">
        <VisualOptionCards
            blockId="minus-sign-visual"
            cards={[
                {
                    id: "predict-the-flip",
                    title: "A curve above the axis, with a faint copy students drag to where the negative version goes",
                    looks:
                        "Imagine a grid with one curve drawn in teal above the horizontal axis, and a faint grey copy of that same curve resting beside it. The faint copy can be picked up and dropped anywhere on the grid, and the family being shown can be switched between line, parabola, cubic, exponential and reciprocal.",
                    manipulate:
                        "Drag the faint copy to where they think the curve lands once a minus sign is added, then release to see the true negative curve appear",
                    reveals:
                        "The negative curve is the same shape turned over the horizontal axis, not a smaller or shifted version of it.",
                    targetsMisconception: "A minus sign in front changes nothing about the shape",
                    paradigm: "prediction",
                    recommended: true,
                },
                {
                    id: "drag-through-zero",
                    title: "A curve with a handle that can be pulled down past the axis into negative numbers",
                    looks:
                        "Imagine a grid with one curve and a single teal handle sitting on it. Pulling the handle downward makes the curve flatten, collapse to a straight flat line at zero, and then open out again upside down, with faint copies of the shapes it passed through left behind on the grid.",
                    manipulate:
                        "Pull the handle down through zero and out the other side, watching the curve collapse and reopen upside down",
                    reveals:
                        "There is no sudden jump at the minus sign: the curve flattens through zero and reopens as its own mirror image.",
                    paradigm: "conventional",
                },
                {
                    id: "mirror-pair-water",
                    title: "A curve and its negative drawn together, mirrored across the axis like a reflection in water",
                    looks:
                        "Imagine a grid where the horizontal axis acts like the surface of still water. One curve sits above it and its mirror image sits below, joined by faint vertical lines connecting matching points. Sliding a marker along the top curve moves its partner underneath at exactly the same distance from the surface.",
                    manipulate:
                        "Slide the marker along the upper curve and watch its partner track it point for point below the axis",
                    reveals:
                        "Each point and its negative sit the same distance from the axis, which is what makes the whole graph a reflection.",
                    paradigm: "comparison",
                    secondView: {
                        shows: "A readout pairing the current y value with its negative as the marker moves",
                        role: "constraining",
                        syncedBy: "flipMarkerX, plus a shared hover highlight linking each point to its mirror partner",
                    },
                },
            ]}
        />
    </Block>,

    <StackLayout key="layout-minus-sign-insight" maxWidth="xl">
        <Block id="minus-sign-insight" padding="sm">
            <EditableParagraph id="para-minus-sign-insight" blockId="minus-sign-insight">
                Each family flips in its own recognisable way. The valley of a parabola becomes a hill, so its
                lowest point turns into its highest. The doubling curve that shot upward now plunges downward just
                as fast. The reciprocal moves house entirely, swapping the corners of the grid it lives in. Same
                shape every time, simply turned over.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
