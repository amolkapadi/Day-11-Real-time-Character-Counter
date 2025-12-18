 const textarea = document.getElementById("textInput");
    const totalCount = document.getElementById("totalCount");
    const remainingCount = document.getElementById("remainingCount");

    const maxLength = 50;

    textarea.addEventListener("input", () => {
      const length = textarea.value.length;
      totalCount.textContent = length;
      remainingCount.textContent = maxLength - length;
    });