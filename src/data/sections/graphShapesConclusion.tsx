import { type ReactElement } from "react";
import { StackLayout } from "@/components/layouts";
import { Block } from "@/components/templates";
import { EditableH2, EditableParagraph } from "@/components/atoms";

export const graphShapesConclusionBlocks: ReactElement[] = [
    <StackLayout key="layout-graph-shapes-wrapup-heading" maxWidth="xl">
        <Block id="graph-shapes-wrapup-heading" padding="md">
            <EditableH2 id="h2-graph-shapes-wrapup-heading" blockId="graph-shapes-wrapup-heading">
                Wrapping Up
            </EditableH2>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-graph-shapes-wrapup" maxWidth="xl">
        <Block id="graph-shapes-wrapup" padding="sm">
            <EditableParagraph id="para-graph-shapes-wrapup" blockId="graph-shapes-wrapup">
                You can now look at an equation and predict the picture. Making the number bigger never lifts a
                graph, it steepens it: a line tilts over, a parabola narrows, a doubling curve takes off sooner.
                Making it negative flips the whole shape over the axis, hill for valley, climb for plunge. And the
                five families really are five different animals, which is why a Pokémon experience curve and a
                Roblox speed boost look nothing alike even though each comes from a single line of maths. Next you
                will meet graphs where two numbers change at once, and the shape starts sliding across the grid as
                well as bending.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
