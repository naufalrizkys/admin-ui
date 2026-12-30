function PostCard({ title, body, isClicked, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`${
        isClicked ? "bg-blue-100" : "bg-white"
      } rounded-xl shadow p-6 cursor-pointer transition-colors duration-200`}
    >
      <h2 className="font-bold text-gray-800 mb-2 capitalize">{title}</h2>
      <p className="text-gray-600 text-sm leading-relaxed">{body}</p>
    </div>
  );
}

export default PostCard;
