const darkmodeBtn = document.getElementById("darkmodeBtn");
const body = document.getElementById("body");
const viewMoreBtn = document.getElementById("viewMoreBtn");
const viewLessBtn = document.getElementById("viewLessBtn");
const categoriesContainer = document.getElementById("categoriesContainer");
const blogGrid = document.getElementById("blogGrid")

let selectedCategory = ''; 
let searchQuery = '';
let currentPage = 1;
let limit = 3;

let blogItems = [];
let categories = [];

const renderBlogs = (blogs) => {
    blogGrid.innerHTML = '';
    
    if (blogs.length === 0) {
        const noResults = document.createElement('p');
        noResults.innerText = "Don't found result";
        noResults.classList.add("text-center", "text-zinc-500", "col-span-full", "py-10");
        blogGrid.append(noResults);
        return;
    }
    
    blogs.forEach(blog => {
        const div = document.createElement('div')
        const img = document.createElement('img')
        const h3 = document.createElement('h3')
        const p = document.createElement('p')
        const span = document.createElement('span')
        img.setAttribute('src', blog.image)
        img.classList.add("object-contain", "size-[200px]", "mx-auto")
        h3.innerText = blog.title.slice(0, 35) + '...'
        h3.classList.add("text-bold", "text-[24px]", "my-auto")
        p.innerText = blog.description.slice(0, 45) + '...'
        p.classList.add("mx-auto", "text-[15px]")
        span.innerText = blog.category
        span.classList.add("text-[12px]", "text-zinc-500", "border", "p-1")
        div.classList.add("border", "rounded-md", "p-5", "blog-card") 
        div.append(img)
        div.append(h3)
        div.append(p)
        div.append(span)
        blogGrid.append(div) 
    })
    updateViewButtons();
}
const updateViewButtons = () => {
    viewMoreBtn.style.display = blogItems.length < limit ? 'none' : 'block';
    viewLessBtn.style.display = limit <= 3 ? 'none' : 'block';
}
const getBlogs = async() => {
    try {
        const params = new URLSearchParams();
        if (selectedCategory) {
            params.append('category', selectedCategory);
        }
        if (searchQuery) {
            params.append('search', searchQuery);
        }
        params.append('page', currentPage);
        params.append('limit', limit);
        const url = `https://ilkinibadov.com/api/b/blogs?${params.toString()}`;
        console.log('Fetching:', url);
        const res = await fetch(url);
        const data = await res.json();
        console.log('Response:', data);
        blogItems = Array.isArray(data) ? data : data.blogs;
        renderBlogs(blogItems);
    } catch (error) {
        console.error('Error fetching blogs:', error);
        blogGrid.innerHTML = '<p class="text-red-500 text-center col-span-full">Somethings gone wrong. Please try again.</p>';
    }
}

getBlogs();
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
viewMoreBtn.addEventListener("click", () => {
    limit += 36;
    getBlogs(); 
})
viewLessBtn.addEventListener("click", () => {
    limit -= 36;
    if(limit < 3) limit = 3;
    getBlogs();
})
if(!localStorage.getItem("darkmode")) {
    localStorage.setItem("darkmode", "light")
}
const setBodyBg = () => {
    const currentMode = localStorage.getItem("darkmode")
    const header = document.querySelector("header")
    const footer = document.querySelector("footer")
    const blogCards = document.querySelectorAll(".border")
    const navLinks = document.querySelectorAll("nav a")
    if(currentMode === "light") {
        body.style.backgroundColor = "#ffffff"
        body.style.color = "#000000"
        header.style.backgroundColor = "#ffffff"
        header.style.color = "#000000"
        footer.style.backgroundColor = "#f3f4f6"
        footer.style.color = "#000000"
        blogCards.forEach(card => {
            card.style.backgroundColor = "#ffffff"
            card.style.color = "#000000"
            card.style.borderColor = "#e5e7eb"
        })
        navLinks.forEach(link => {
            link.style.color = "#4b5563"
        })
        darkmodeBtn.textContent = "Enable Dark mode"
        darkmodeBtn.style.backgroundColor = "#dc2626"
        darkmodeBtn.style.color = "#ffffff"
    } else {
        body.style.backgroundColor = "#0f172a"
        body.style.color = "#ffffff"

        header.style.backgroundColor = "#1e293b"
        header.style.color = "#ffffff"
        header.style.borderColor = "#334155"

        footer.style.backgroundColor = "#1e293b"
        footer.style.color = "#ffffff"
        footer.style.borderColor = "#334155"

        blogCards.forEach(card => {
            card.style.backgroundColor = "#1e293b"
            card.style.color = "#ffffff"
            card.style.borderColor = "#334155"
        })

        navLinks.forEach(link => {
            link.style.color = "#e2e8f0"
        })
        
        darkmodeBtn.textContent = "Enable Light mode"
        darkmodeBtn.style.backgroundColor = "#22c55e"
        darkmodeBtn.style.color = "#ffffff"
    }
}
setBodyBg()
darkmodeBtn.addEventListener("click", () => {
    const currentMode = localStorage.getItem("darkmode")
    const newMode = currentMode === "light" ? "dark" : "light"
    localStorage.setItem("darkmode", newMode)
    setBodyBg()
})
const searchInput = document.getElementById("searchInput");
if (searchInput) {
    let searchTimeout;
    searchInput.addEventListener("input", (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchQuery = e.target.value;
            currentPage = 1;
            limit = 3;
            getBlogs();
        }, 500);
    });
}
