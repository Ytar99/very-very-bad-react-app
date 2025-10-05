import FormInput from "./FormInput";
import FormActions from "./FormActions";

const PostForm = ({
  newPostTitle,
  newPostBody,
  onTitleChange,
  onBodyChange,
  onSubmit,
  theme,
}) => {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        marginBottom: "30px",
        padding: "20px",
        backgroundColor: theme === "light" ? "#f9f9f9" : "#2a2a2a",
        borderRadius: "8px",
      }}
    >
      <FormInput
        label="Title"
        value={newPostTitle}
        onChange={onTitleChange}
        theme={theme}
      />
      <FormInput
        label="Body"
        value={newPostBody}
        onChange={onBodyChange}
        theme={theme}
        isTextarea
      />
      <FormActions theme={theme} />
    </form>
  );
};

export default PostForm;
