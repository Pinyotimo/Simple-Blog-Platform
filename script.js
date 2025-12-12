javascript
document.addEventListener("DOMContentLoaded", () => {
  const posts = [
    { title: "My First Blog Post", content: "This is the beginning of my blogging journey!"},
    { title: "Why I Love Coding", content: "Sharing my passion for programming and tech."}
  ];

  const postsContainer = document.getElementById("blog-posts");
  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";
    div.innerHTML = `<h3>${post.title}</h3><p>${post.content}</p>`;
    postsContainer.appendChild(div);
});
});


