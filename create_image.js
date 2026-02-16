var myBtn = document.getElementById("btn");
myBtn.style.fontSize="22px"

myBtn.addEventListener("click", () => {
  const container = document.getElementById("create-image");

  const img = document.createElement("img");
  img.src = "https://images.unsplash.com/photo-1530092285049-1c42085fd395?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0";
  img.style.width = "25%";
  img.style.height = "25%";

  container.appendChild(img); 
});






