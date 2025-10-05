import PageHeader from '../components/layout/PageHeader';
import {
  Box,
  HStack,
  Button,
  IconButton,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useDisclosure,
  Text,
  VStack,
  Input,
} from '@chakra-ui/react';
import { ChatBubbleLeftRightIcon, PaperAirplaneIcon } from '@heroicons/react/24/outline';

function LibraryManagement() {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <Box p={8}>
      <PageHeader
        title="Library Management"
        description="Manage library resources"
      >
        <HStack spacing={4}>
          <Button colorScheme="blue">Live data</Button>
          <Button colorScheme="green">Footfall data</Button>
        </HStack>
      </PageHeader>

      <IconButton
        icon={<ChatBubbleLeftRightIcon width="24px" height="24px" />}
        isRound
        size="lg"
        colorScheme="purple"
        position="fixed"
        bottom="40px"
        right="40px"
        onClick={onOpen}
        aria-label="Open Assistant"
        shadow="lg"
      />

      <Modal isOpen={isOpen} onClose={onClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Assistant</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <Box
                w="100%"
                h="300px"
                overflowY="auto"
                border="1px solid"
                borderColor="gray.200"
                borderRadius="md"
                p={4}
              >
                <Text>Hello! How can I help you today?</Text>
              </Box>
              <HStack w="100%">
                <Input placeholder="Type your message..." />
                <IconButton
                  icon={<PaperAirplaneIcon width="20px" height="20px" />}
                  aria-label="Send message"
                  colorScheme="purple"
                />
              </HStack>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button onClick={onClose}>Close</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}

export default LibraryManagement;