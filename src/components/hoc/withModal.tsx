import { type ComponentType, useState } from "react";
import Modal from "../ui/Modal";

interface WithModalProps {
    modalTitle?: string;
    modalSize?: "sm" | "md" | "lg";
}

// ✅ HOC for Modal Functionality - Adds modal behavior to any component
function withModal<P extends object>(WrappedComponent: ComponentType<P>, defaultTitle = "Modal") {
    return function WithModalComponent(props: P & WithModalProps) {
        const { modalTitle, modalSize, ...rest } = props;
        const [isOpen, setIsOpen] = useState(false);

        const openModal = () => setIsOpen(true);
        const closeModal = () => setIsOpen(false);

        // Inject modal controls into the wrapped component
        const enhancedProps = {
            ...rest,
            openModal,
            closeModal,
            isModalOpen: isOpen,
        } as P;

        return (
            <>
                <WrappedComponent {...enhancedProps} />
                <Modal isOpen={isOpen} onClose={closeModal} title={modalTitle || defaultTitle} size={modalSize}>
                    {/* Modal content can be passed as children */}
                    <div className="p-4">
                        <p>Modal content goes here</p>
                    </div>
                </Modal>
            </>
        );
    };
}

export default withModal;
