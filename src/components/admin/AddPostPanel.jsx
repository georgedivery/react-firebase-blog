import DatePicker from "react-datepicker";

import RichTextEditor from "./RichTextEditor";

function AddPostPanel({
  title,
  setTitle,
  excerpt,
  setExcerpt,
  content,
  setContent,
  setImageFile,
  date,
  setDate,
  handleCreatePost,
  isSubmitting,
}) {
  return (
    <section className="create-new-post-section admin-content-panel">
      <div className="admin-panel-heading">
        <h2>Add Post</h2>
        <p>Write a new post and publish it to your home page feed.</p>
      </div>

      <form className="post-form" onSubmit={handleCreatePost}>
        <input
          type="text"
          placeholder="Post title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />

        <DatePicker
          selected={date}
          onChange={(selectedDate) => setDate(selectedDate)}
          dateFormat="dd.MM.yyyy"
          placeholderText="Publish date"
          className="date-picker-input"
          wrapperClassName="date-picker-wrapper"
          calendarClassName="blog-datepicker"
          popperClassName="blog-datepicker-popper"
          showPopperArrow={false}
        />

        <input
          type="text"
          placeholder="Short excerpt"
          value={excerpt}
          onChange={(event) => setExcerpt(event.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={(event) => setImageFile(event.target.files?.[0] || null)}
        />

        <RichTextEditor
          value={content}
          onChange={setContent}
          placeholder="Post content"
        />

        <button
          type="submit"
          className="post-submit-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Creating..." : "Create post"}
        </button>
      </form>
    </section>
  );
}

export default AddPostPanel;
