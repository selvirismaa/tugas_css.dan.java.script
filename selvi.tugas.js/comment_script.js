const commentInput = document.getElementById("commentInput");
const submitComment = document.getElementById("submitComment");
const commentList = document.getElementById("commentList");
const errorComment = document.getElementById("errorComment");

submitComment.addEventListener("click", () => {
  const text = commentInput.value.trim();
  errorComment.textContent = "";

  if (text === "" || text.length < 5) {
    errorComment.textContent = "Komentar minimal 5 karakter!";
    return;
  }

  const commentItem = document.createElement("div");
  commentItem.className = "comment-item";

  const p = document.createElement("p");
  p.textContent = text;

  const del = document.createElement("button");
  del.textContent = "x";
  del.addEventListener("click", () => {
    commentList.removeChild(commentItem);
  });

  commentItem.appendChild(p);
  commentItem.appendChild(del);
  commentList.appendChild(commentItem);

  commentInput.value = "";
});