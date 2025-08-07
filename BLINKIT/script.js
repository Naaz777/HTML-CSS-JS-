window.addEventListener("load", function () {
      const savedAddress = localStorage.getItem("userAddress");
      if (!savedAddress) {
        document.getElementById("addressPopup").style.display = "flex";
      } else {
        document.querySelector(".headerAddress p").textContent = savedAddress;
      }
    });

    function saveAddress() {
      const input = document.getElementById("userAddressInput").value;
      if (input.trim() !== "") {
        localStorage.setItem("userAddress", input);
        document.querySelector(".headerAddress h3").textContent = input;
        document.getElementById("addressPopup").style.display = "none";
      }
    }

    // Rotating Search Placeholder
    const searchInput = document.querySelector(".searchBox input");
    const suggestions = ["curd", "wheat", "milk", "rice", "maggie"];
    let index = 0;

    setInterval(() => {
      searchInput.placeholder = `Search "${suggestions[index]}"`;
      index = (index + 1) % suggestions.length;
    }, 2000);

    // Cart Logic
    const cartItems = [];

    function openCart() {
      document.getElementById("cartPopup").style.display = "flex";
      displayCart();
    }

    function closeCart() {
      document.getElementById("cartPopup").style.display = "none";
    }

    function addToCart() {
      const input = document.getElementById("cartItemInput");
      if (input.value.trim() !== "") {
        cartItems.push(input.value.trim());
        input.value = "";
        displayCart();
      }
    }

    function displayCart() {
      const list = document.getElementById("cartList");
      list.innerHTML = "";
      cartItems.forEach((item, i) => {
        const li = document.createElement("li");
        li.textContent = `${i + 1}. ${item}`;
        list.appendChild(li);
      });
    }