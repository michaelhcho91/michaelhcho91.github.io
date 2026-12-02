import { useState, useEffect } from "react";
import Modal from "./Modal";
import CodeSnippet from "./CodeSnippet";

const TIME_TO_COMPLETE = 2000;

const SkillIcon = ({ label, icon }: { label: string; icon: string }) => {
  const [displayLabel, setDisplayLabel] = useState("");
  const [isRendering, setIsRendering] = useState(true);
  const [isModalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    const { length } = displayLabel;
    const timeout = TIME_TO_COMPLETE / label.length;

    setTimeout(() => {
      if (length !== label.length) {
        setIsRendering(true);
        const newLabel = displayLabel + label.slice(length, length + 1);
        setDisplayLabel(newLabel);
      } else {
        setIsRendering(false);
      }
    }, timeout);
  });

  const resetDisplayLabel = () => {
    setDisplayLabel("");
  };

  const toggleModal = () => {
    setModalVisible(!isModalVisible);
  };

  const snippet = (
    <code>
      {`SkillIcon.jsx
...
useEffect(() => {
  const { length } = displayLabel;
  const timeout = TIME_TO_COMPLETE / label.length;

  setTimeout(() => {
    if (length !== label.length) {
      setIsRendering(true);
      const newLabel = displayLabel + label.slice(length, length + 1);
      // Every {timeout} milliseconds, concatenate one more character to the 'displayLabel'.
      setDisplayLabel(newLabel);
    } else {
      setIsRendering(false);
      // Use 'isRendering' state to prevent early trigger.
    }
  }, timeout);
});`}
    </code>
  );

  return (
    <li className="skill-icon">
      <Modal isVisible={isModalVisible} closeModal={toggleModal}>
        <CodeSnippet snippet={snippet} />
      </Modal>
      <i
        className={`devicon-${icon}`}
        onClick={toggleModal}
        title="SkillIcon"
      />
      <span
        onMouseEnter={() => {
          if (!isRendering) resetDisplayLabel();
        }}
      >
        {displayLabel}
      </span>
    </li>
  );
};

export default SkillIcon;
