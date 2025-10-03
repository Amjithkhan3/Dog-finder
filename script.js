
    // Load breeds into dropdown when page loads
    async function loadBreeds() {
      const res = await fetch("https://dog.ceo/api/breeds/list/all");
      const data = await res.json();
      const breedSelect = document.getElementById("breedSelect");

      const breeds = Object.keys(data.message);
      breeds.forEach(breed => {
        let option = document.createElement("option");
        option.value = breed;
        option.textContent = breed.charAt(0).toUpperCase() + breed.slice(1);
        breedSelect.appendChild(option);
      });
    }

    // Function for random dog
    async function getRandomDog() {
      const res = await fetch("https://dog.ceo/api/breeds/image/random");
      const data = await res.json();
      showDog(data.message);
    }

    // Function to search dog by selected breed
    async function searchDog() {
      const breed = document.getElementById("breedSelect").value.toLowerCase();
      if (!breed) {
        alert("Please select a breed!");
        return;
      }

      try {
        const res = await fetch(`https://dog.ceo/api/breed/${breed}/images/random`);
        if (!res.ok) throw new Error("Breed not found!");
        const data = await res.json();
        showDog(data.message, breed);
      } catch (err) {
        document.getElementById("dogResult").innerHTML = `<p class="text-danger">❌ ${err.message}</p>`;
      }
    }

    // Display dog with breed name
    function showDog(imageUrl, breed = null) {
      if (!breed) {
        breed = imageUrl.split("/")[4]; 
      }
      breed = breed.replace("-", " ");
      breed = breed.charAt(0).toUpperCase() + breed.slice(1);

      document.getElementById("dogResult").innerHTML = `
        <img src="${imageUrl}" alt="Dog Image">
        <div class="breed-name">${breed}</div>
      `;
    }

    // Load breeds when page starts
    loadBreeds();
  