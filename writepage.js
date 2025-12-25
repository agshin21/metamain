const categoriesContainer = document.getElementById("categoriesContainer")

const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => resolve(reader.result);
        reader.onerror = (error) => reject(error);
    });
};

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

const createBlog = async () => {
    const token = localStorage.getItem("accessToken");
    const title = document.getElementById("blogTitle").value.trim();
    const description = document.getElementById("blogDesc").value.trim();
    const category = document.getElementById("blogCategory").value;
    const fileInput = document.getElementById("blogImageFile");
    const file = fileInput.files[0];

    if (!title || !description || !category || !file) {
        alert("Please complete all information!");
        return;
    }

    try {
        
        const imageString = await convertToBase64(file);

        const blogData = {
            title: title,
            description: description,
            category: category, 
            image: imageString  
        };

        const res = await fetch('https://ilkinibadov.com/api/b/blogs', {
            method: "POST",
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(blogData )
        });

        if (res.ok) {
            const data = await res.json();
            alert("Creating successfully");
            window.location.href = 'myblog.html'; 
        } else {
            const errorResponse = await res.text();
            console.error("Server error", errorResponse);
            alert("Unknown error");
        }
    } catch (err) {
        console.error("Code error:", err);
    }
};



document.getElementById("blogCrtBtn").addEventListener("click", createBlog)

