import { useState } from "react";
import styled from "styled-components";

const ModalBackground = styled.div`
    position: absolute;
    left: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background-color: #e9e9e9;
    overflow: auto
`;

const ModalContent = styled.div`
    margin: 12% auto;
    padding: 24px;
    background-color: white;
    width: 50%;
`;

export const Modal = ({children}: any) => {

    const [show, setShow] = useState(false);

    return (
        <>
            <button onClick={() => setShow(true)}>Show Modal</button>
            { show && <ModalBackground>
                <ModalContent onClick={(e) => e.stopPropagation()}>
                    <button onClick={() => setShow(false)}>Hide Modal</button>
                    {children}
                </ModalContent>
            </ModalBackground>}
        </>
    )
}