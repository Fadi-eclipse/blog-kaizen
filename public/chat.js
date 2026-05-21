// Make connection
const socket = io();
const blogList = document.querySelector(".blog-list");

const createBlogLink = (blog) => {
  const link = document.createElement("a");
  link.className = "single";
  link.href = `/blogs/${blog._id}`;
  link.dataset.blogId = blog._id;

  const title = document.createElement("h3");
  title.className = "title";
  title.textContent = blog.title;

  const snippet = document.createElement("p");
  snippet.className = "snippet";
  snippet.textContent = blog.snippet;

  link.append(title, snippet);
  return link;
};

if (blogList) {
  socket.on("blog-created", (blog) => {
    const existingBlog = blogList.querySelector(`[data-blog-id="${blog._id}"]`);

    if (existingBlog) {
      return;
    }

    const emptyMessage = blogList.querySelector(".empty-blog-message");

    if (emptyMessage) {
      emptyMessage.remove();
    }

    blogList.prepend(createBlogLink(blog));
  });

  socket.on("blog-deleted", (blogId) => {
    const deletedBlog = blogList.querySelector(`[data-blog-id="${blogId}"]`);

    if (deletedBlog) {
      deletedBlog.remove();
    }

    if (!blogList.querySelector(".single")) {
      const emptyMessage = document.createElement("p");
      emptyMessage.className = "empty-blog-message";
      emptyMessage.textContent = "There are no blogs to display...";
      blogList.append(emptyMessage);
    }
  });
}
