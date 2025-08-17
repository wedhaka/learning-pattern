import styled from "styled-components"

interface iSplitScreen {
    Left: any,
    Right: any,
    leftWidth: any,
    rightWidth: any
}

const Container = styled.div`
    display: flex;
`
const Panel: any = styled.div`
    flex: ${(p: any) => p.flex};
    background-color: ${(p: any) => p.bg};
`

export const SplitScreen = ({ Left, Right, leftWidth = 1, rightWidth = 1 } : iSplitScreen) => {
    return (
        <Container>
            <Panel flex={leftWidth} bg="#CCC" >
                <Left />
            </Panel>
            <Panel flex={rightWidth} bg="#333" >
                <Right />
            </Panel>
        </Container>
    )
}