export const getPosts = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await response.json();
    return posts;
  } catch (error) {
    console.error("[Services] Gagal mengambil data posts:", error.message);
    throw error;
  }
};

export const newUsers = [
  {
    name: "Budi",
    email: "budi@gmail.com",
    street: "Jl. Diponegoro",
    city: "Yogyakarta",
    age: 30,
    job: "UI Designer",
  },
  {
    name: "Rina",
    email: "rina@gmail.com",
    street: "Jl. Sudirman",
    city: "Jakarta",
  },
];

export const getUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    // Data tambahan statis untuk city dan street
    const additionalData = [
      { street: "Jl. Indraprasta", city: "Semarang" },
      { street: "Jl. Imam Bonjol", city: "Ungaran" },
      { street: "Jl. Pemuda", city: "Kendal" },
      { street: "Jl. Diponegoro", city: "Yogyakarta" },
      { street: "Jl. Sudirman", city: "Jakarta" },
      { street: "Jl. Gatot Subroto", city: "Bandung" },
      { street: "Jl. Ahmad Yani", city: "Surabaya" },
      { street: "Jl. Malioboro", city: "Yogyakarta" },
      { street: "Jl. Pahlawan", city: "Semarang" },
      { street: "Jl. Veteran", city: "Malang" },
    ];

    return users.map((user, index) => {
      const { street, city } = additionalData[index] || {};
      return {
        name: user.name,
        email: user.email,
        // Object Property Shorthand: { street, city } sama dengan { street: street, city: city }
        street,
        city,
      };
    });
  } catch (error) {
    console.error("[Services] Gagal mengambil data:", error.message);
    throw error;
  }
};
