import * as React from "react";
import {
  View,
  Pressable,
  StyleSheet,
  Modal,
  TouchableWithoutFeedback,
} from "react-native";

type HoverCardContextProps = {
  open: boolean;
  setOpen: (v: boolean) => void;
};

const HoverCardContext = React.createContext<HoverCardContextProps | null>(null);

function useHoverCard() {
  const ctx = React.useContext(HoverCardContext);
  if (!ctx) throw new Error("HoverCard components must be inside <HoverCard />");
  return ctx;
}

/* ================= ROOT ================= */

function HoverCard({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <HoverCardContext.Provider value={{ open, setOpen }}>
      {children}
    </HoverCardContext.Provider>
  );
}

/* ================= TRIGGER ================= */

function HoverCardTrigger({ children }: { children: React.ReactNode }) {
  const { setOpen } = useHoverCard();

  return (
    <Pressable
      onPressIn={() => setOpen(true)}
      onPressOut={() => setOpen(false)}
    >
      {children}
    </Pressable>
  );
}

/* ================= CONTENT ================= */

function HoverCardContent({ children }: { children: React.ReactNode }) {
  const { open, setOpen } = useHoverCard();

  if (!open) return null;

  return (
    <Modal transparent animationType="fade" visible={open}>
      <TouchableWithoutFeedback onPress={() => setOpen(false)}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.card}>{children}</View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: 260,
    borderRadius: 12,
    padding: 14,
    backgroundColor: "white",
    elevation: 6, // android shadow
    shadowColor: "#000", // ios shadow
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
});
