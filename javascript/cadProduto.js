document.addEventListener('DOMContentLoaded', () => {
    // Elementos do DOM
    const productName = document.getElementById('productName');
    const deliveryTime = document.getElementById('deliveryTime');
    const price = document.getElementById('price');
    const description = document.getElementById('description');
    const sellerName = document.getElementById('sellerName');
    const rating = document.getElementById('rating');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const publishBtn = document.getElementById('publishBtn');

    let uploadedImageBase64 = "";

    const checkFormValidity = () => {
        const areTextFieldsValid = productName.value.trim() !== '' &&
                                 deliveryTime.value.trim() !== '' &&
                                 price.value.trim() !== '' &&
                                 description.value.trim() !== '' &&
                                 sellerName.value.trim() !== '' &&
                                 rating.value.trim() !== '';
        const isImageUploaded = uploadedImageBase64 !== "";
        publishBtn.disabled = !(areTextFieldsValid && isImageUploaded);
    };

    imageUpload.addEventListener('change', (event) => {
        console.log("Evento 'change' do input de imagem disparado."); // Diagnóstico
        const file = event.target.files[0];

        if (file) {
            console.log("Arquivo selecionado:", file.name, `Tamanho: ${(file.size / 1024).toFixed(2)} KB`); // Diagnóstico

            const fileSizeInMB = file.size / 1024 / 1024;
            const maxSizeInMB = 4.5;

            if (fileSizeInMB > maxSizeInMB) {
                alert(`A imagem é muito grande (${fileSizeInMB.toFixed(2)} MB). Por favor, escolha um arquivo menor que ${maxSizeInMB} MB.`);
                imageUpload.value = "";
                return;
            }

            const reader = new FileReader();

            // O que fazer quando a imagem for lida com sucesso
            reader.onload = (e) => {
                console.log("FileReader terminou de ler o arquivo (onload)."); // Diagnóstico
                uploadedImageBase64 = e.target.result;
                
                imagePreview.src = uploadedImageBase64;
                imagePreview.style.display = 'block';
                console.log("Pré-visualização da imagem atualizada."); // Diagnóstico

                checkFormValidity();
            };

            // O que fazer se ocorrer um erro ao ler a imagem
            reader.onerror = (error) => {
                console.error("Ocorreu um erro ao ler o arquivo:", error); // Diagnóstico
                alert("Não foi possível ler o arquivo de imagem. Por favor, tente outro.");
            };

            // Inicia a leitura do arquivo
            console.log("Iniciando a leitura do arquivo com FileReader..."); // Diagnóstico
            reader.readAsDataURL(file);
        } else {
            console.log("Nenhum arquivo foi selecionado."); // Diagnóstico
        }
    });

    document.querySelectorAll('.input-field').forEach(input => {
        input.addEventListener('input', checkFormValidity);
    });

    publishBtn.addEventListener('click', () => {
        const uniqueProductId = `prod_${Date.now()}`;
        const product = {
            id: uniqueProductId,
            nome: productName.value.trim(),
            prazo: deliveryTime.value.trim(),
            preco: parseFloat(price.value),
            descricao: description.value.trim(),
            vendedor: sellerName.value.trim(),
            avaliacao: parseFloat(rating.value),
            imagem: uploadedImageBase64 
        };

        try {
            const existingProductsJSON = localStorage.getItem('produtos');
            let products = existingProductsJSON ? JSON.parse(existingProductsJSON) : [];
            products.push(product);
            localStorage.setItem('produtos', JSON.stringify(products));
            alert("Serviço publicado com sucesso!");
            window.location.href = 'vendas.html';
        } catch (error) {
            console.error("Erro ao salvar no Local Storage: ", error);
            alert("Ocorreu um erro ao publicar o serviço. Verifique o console para mais detalhes.");
        }
    });

    checkFormValidity();
});