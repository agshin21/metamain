const myBlogs = document.getElementById("myBlogs")
const categoriesContainer = document.getElementById("categoriesContainer")

const getMyBlogs = async() => {
    const token = localStorage.getItem("accessToken")
    const container = document.getElementById("myBlogs")

    if(!token) {
        window.location.href = 'login.html'
        return;
    }

    try {
        const res = await fetch('https://ilkinibadov.com/api/b/blogs/user/me',{
         method: 'GET',
         headers: {
          'Authorization' : `Bearer ${token}`,
          'Content-Type' : 'application/json'  
         },   
        })
        
        const blogs = await res.json()
        console.log("My blogs:", blogs)
        renderMyBlogs(blogs)
    } catch (error) {
        console.error(error)
        container.innerText = "Unknown error "
    }
}

const renderMyBlogs = (blogs) => {
    const container = document.getElementById("myBlogs")
    container.innerHTML = '';
    
    if(blogs.length === 0) {
        const emptyMsg = document.createElement("p")
        emptyMsg.textContent = "You don't create blog"
        container.append(emptyMsg)
        return;
    }

    blogs.forEach(blog => {
        const card = document.createElement("div")
        card.classList.add('border', 'rounded-lg', 'overflow-hidden', 'shadow-sm', 'bg-white', 'flex', 'flex-col')
        const img = document.createElement("img")
        img.src = blog.image || "https://via.placeholder.com/400x200"
        img.alt = blog.title
        img.classList.add("w-full", "h-48", "object-cover")
        const contentDiv = document.createElement("div")
        contentDiv.classList.add("p-4", "flex-1", "flex", "flex-col")
        const category = document.createElement("span")
        category.textContent = blog.category
        category.classList.add("text-xs", "font-semibold", "text-blue-600", "uppercase", "mb-2")
        const title = document.createElement("h3")
        title.textContent = blog.title
        title.classList.add("text-xl", "font-bold", "mb-2", "text-gray-900")
        const description = document.createElement("p")
        description.textContent = blog.description
        description.classList.add("text-gray-600", "text-xs", "line-clamp-3", "mb-4", "flex-1")
        const footer = document.createElement("footer")
        footer.classList.add("flex", "justify-between", "items-center", "mt-auto", "pt-4", "border-t")
        const deleteBtn = document.createElement("button")
        deleteBtn.textContent = "Delete"
        deleteBtn.classList.add("text-red-500", "hover:text-red-700", "text-xs", "font-medium", "transition-colors")
        deleteBtn.onclick = () => deleteBlog(blog._id)
        const date = document.createElement("span")
        const blogDate = new Date(blog.createdAt).toLocaleDateString("az-AZ")
        date.textContent = blogDate
        date.classList.add("text-gray-400", "text-xs")
        footer.append(deleteBtn, date)
        contentDiv.append(category, title, description, footer)
        card.append(img, contentDiv)
        container.append(card)
    })
    
    // Bloqlar render olunduqdan sonra dark mode rənglərini tətbiq edirik
    setBodyBg();
}

getMyBlogs()

const renderCategories = (categories) => {  
    categoriesContainer.innerHTML = ''; 
    const allButton = document.createElement('button');
    allButton.innerText = 'All';
    allButton.classList.add("flex", "flex-col", "hover:cursor-pointer", "text-zinc-500", "focus:text-red-500", "category-btn");
    allButton.addEventListener("click", () => {
        selectedCategory = ''; 
        currentPage = 1; 
        limit = 3; 
        document.querySelectorAll('.category-btn').forEach(btn => {
            btn.classList.remove('active-category');
        });
        allButton.classList.add('active-category');
        getBlogs();
    });
    allButton.classList.add('active-category'); 
    categoriesContainer.append(allButton);
    categories.forEach(category => {
        const button = document.createElement('button');
        button.innerText = category;
        button.classList.add("flex", "flex-col", "hover:cursor-pointer", "text-zinc-500", "focus:text-red-500", "category-btn");
        button.addEventListener("click", () => {
            selectedCategory = category;
            currentPage = 1; 
            limit = 3;  
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active-category');
            });
            button.classList.add('active-category');
            getBlogs();
        });
        categoriesContainer.append(button);
    });
}
const getAllCategories = async() => {
    try {
        const res = await fetch("https://ilkinibadov.com/api/b/blogs/categories");
        const data = await res.json();
        categories = data;
        renderCategories(categories);
    } catch (error) {
        console.error('Error fetching categories:', error);
    }
}
getAllCategories();

if(!localStorage.getItem("darkmode")) {
    localStorage.setItem("darkmode", "light")
}


if(!localStorage.getItem("darkmode")) {
    localStorage.setItem("darkmode", "light")
}


const setBodyBg = () => {
    const currentMode = localStorage.getItem("darkmode")
    const body = document.getElementById("body");
    const header = document.querySelector("header")
    const footer = document.querySelector("footer")
    const blogCards = document.querySelectorAll(".border")
    const navLinks = document.querySelectorAll("nav a")
    const darkmodeBtn = document.getElementById("darkmodeBtn");

    if(currentMode === "light") {
        body.style.setProperty("background-color", "#ffffff", "important");
        body.style.setProperty("color", "#000000", "important");
        if(header) header.style.setProperty("background-color", "#ffffff", "important");
        if(footer) {
            footer.style.setProperty("background-color", "#f3f4f6", "important");
            footer.querySelectorAll("h4, p, a, span").forEach(el => el.style.setProperty("color", "#4b5563", "important"));
        }
        blogCards.forEach(card => {
            card.style.setProperty("background-color", "#ffffff", "important");
            card.style.setProperty("color", "#000000", "important");
        });
        if(darkmodeBtn) {
            darkmodeBtn.textContent = "Enable Dark mode";
            darkmodeBtn.style.backgroundColor = "#dc2626";
        }
    } else {
        body.style.setProperty("background-color", "#0f172a", "important");
        body.style.setProperty("color", "#ffffff", "important");
        if(header) header.style.setProperty("background-color", "#1e293b", "important");
        if(footer) {
            footer.style.setProperty("background-color", "#1e293b", "important");
            footer.querySelectorAll("h4, p, a, span").forEach(el => el.style.setProperty("color", "#e2e8f0", "important"));
        }
        blogCards.forEach(card => {
            card.style.setProperty("background-color", "#1e293b", "important");
            card.style.setProperty("color", "#ffffff", "important");
        });
        if(darkmodeBtn) {
            darkmodeBtn.textContent = "Enable Light mode";
            darkmodeBtn.style.backgroundColor = "#22c55e";
        }
    }
}


setBodyBg();


const darkmodeBtnElement = document.getElementById("darkmodeBtn");
if (darkmodeBtnElement) {
    darkmodeBtnElement.addEventListener("click", () => {
        const currentMode = localStorage.getItem("darkmode")
        const newMode = currentMode === "light" ? "dark" : "light"
        localStorage.setItem("darkmode", newMode)
        setBodyBg()
    })
}

