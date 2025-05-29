import { globalSelectors } from "../../../store/global/global.selectors";
import { useSelector } from "react-redux";
import { Modal, ModalOverlay, ModalContent, Spinner } from "../../ui";

export const GlobalLoader = () => {
  const isLoading = useSelector(globalSelectors.isLoading);

  if (!isLoading) return null;

  return (
    <Modal isOpen={isLoading} onClose={() => {}} closeOnOverlayClick={false}>
      <ModalOverlay className="bg-black bg-opacity-50" />
      <ModalContent
        className="bg-transparent shadow-none max-w-fit"
        aria-label="Loading"
        role="alert"
      >
        <Spinner size="xl" colorScheme="primary" thickness={4} />
      </ModalContent>
    </Modal>
  );
};
