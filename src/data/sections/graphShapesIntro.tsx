import { type ReactElement } from "react";
import { StackLayout } from "@/components/layouts";
import { Block } from "@/components/templates";
import { EditableH1, EditableParagraph } from "@/components/atoms";

export const graphShapesIntroBlocks: ReactElement[] = [
    <StackLayout key="layout-graph-shapes-title" maxWidth="xl">
        <Block id="graph-shapes-title" padding="md">
            <EditableH1 id="h1-graph-shapes-title" blockId="graph-shapes-title">
                How One Number Changes the Shape of a Graph
            </EditableH1>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-block-1788004472234" maxWidth="xl">
        <Block id="block-1788004472234" padding="sm">
            <EditableParagraph id="para-block-1788004472234" blockId="block-1788004472234"></EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-block-1788004464216" maxWidth="xl">
        <Block id="block-1788004464216" padding="sm">
            <EditableParagraph id="para-block-1788004464216" blockId="block-1788004464216"></EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-graph-shapes-opening" maxWidth="xl">
        <Block id="graph-shapes-opening" padding="sm">
            <EditableParagraph id="para-graph-shapes-opening" blockId="graph-shapes-opening">
                In Pokémon, the experience needed for your next level does not climb in a straight line. The first
                few levels arrive in minutes, then each one takes noticeably longer than the last. A Roblox speed
                boost behaves differently again: double your walkspeed and the picture of your journey changes in a
                completely different way. Both are graphs, and in both cases a single number inside the equation
                decides the shape you end up looking at.
            </EditableParagraph>
        </Block>
    </StackLayout>,

    <StackLayout key="layout-graph-shapes-promise" maxWidth="xl">
        <Block id="graph-shapes-promise" padding="sm">
            <EditableParagraph id="para-graph-shapes-promise" blockId="graph-shapes-promise">
                Here we take five families of graph, the straight line, the parabola, the cubic, the exponential and
                the reciprocal, and change one number in each of them. By the end you will be able to say what the
                picture is about to do before anything is plotted. If you can put a point on a pair of axes and read
                off its coordinates, you already have everything you need to start.
            </EditableParagraph>
        </Block>
    </StackLayout>,
];
