const login = async () => {
  try {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });

    const role = res?.data?.role;

    if (!role) {
      console.error("Role is missing in response:", res?.data);
      alert("Invalid login or role not returned.");
      return;
    }

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "teacher") {
      navigate("/teacher/dashboard");
    } else {
      navigate("/student/dashboard");
    }
  } catch (error) {
    console.error("Login error:", error);
  }
};
