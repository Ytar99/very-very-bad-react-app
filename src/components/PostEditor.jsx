import FormInput from "./FormInput";
import ActionButton from "./ActionButton";

const PostEditor = ({
  editTitle,
  editBody,
  onTitleChange,
  onBodyChange,
  onSave,
  onCancel,
  theme,
}) => {
  return (
    <div>
      <FormInput
        label="Title"
        value={editTitle}
        onChange={onTitleChange}
        theme={theme}
      />
      <FormInput
        label="Body"
        value={editBody}
        onChange={onBodyChange}
        theme={theme}
        isTextarea
      />
      <div style={{ display: "flex", gap: "10px" }}>
        <ActionButton onClick={onSave} theme={theme}>
          Save
        </ActionButton>
        <ActionButton onClick={onCancel} theme={theme}>
          Cancel
        </ActionButton>
      </div>
    </div>
  );
};

export default PostEditor;
