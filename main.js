
const functionConvert = (params) => {
    
    const ip = document.getElementById('ip').value;
    const mask = document.getElementById('mask').value;
    
    const octetos = ip.split(".");
    let binarios = [];
    let netMask = "";
    let netWorkID = "";
    let broadCast = "";

    octetos.forEach((element, i) => {
        let number = parseInt(element, 10);
        let bin = number.toString(2).padStart(8,'0');
        binarios.push(bin);
    });

    for (let i = 0; i < 32; i++){
        if(i < parseInt(mask, 10)){
           netMask += '1';     
        }else{
            netMask += '0';
        }       
    }



    const ipBinario = binarios.join('.');
    const netMaskBinario = netMask.match(/.{1,8}/g).join(".");

    
    console.log(typeof(ipBinario));
    
    //const netMaskDecimal = netMaskBinario.map(bin => parseInt(bin, 2));

    const netMaskDecimal = netMask
        .match(/.{1,8}/g)
        .map(bin => parseInt(bin, 2)) 
        .join(".");

    
    document.getElementById("ip-bin").textContent = `${ipBinario} `;
    document.getElementById("ip-dec").textContent = ` ${ip}`;
    document.getElementById("mask-bin").textContent = `${netMaskBinario} `;
    document.getElementById("mask-dec").textContent = ` ${netMaskDecimal}`;

    const arrayIPData = ipBinario.split('.');
    const arrayMaskData = netMaskBinario.split('.');

    let aux = 0;
    arrayIPData.forEach((octetoIP, index) => {
        const octetoMask = arrayMaskData[index]
        
        octetoIP.split('').forEach((bit, i) => {

            // Network ID
            if(bit === octetoMask[i] && bit === '1') {
                netWorkID += '1';
            }else {
                netWorkID += '0';
            }
            
            // BroadCast
            if((aux + 1) <= parseInt(mask, 10)){
                broadCast +=  bit;
            }else{
                broadCast += '1';
            }
            aux++;
        })
    })


    const netWorkBinario = netWorkID.match(/.{1,8}/g).join(".");
    const broadCastBinario = broadCast.match(/.{1,8}/g).join(".")

    const netWorkDecimal = netWorkID
        .match(/.{1,8}/g)
        .map(bin => parseInt(bin, 2)) 
        .join(".");

    const broadCastDecimal = broadCast
        .match(/.{1,8}/g)
        .map(bin => parseInt(bin, 2)) 
        .join(".");


    
    document.getElementById("network-id").textContent = `${netWorkBinario} `;
    document.getElementById("network-id-dec").textContent = ` ${netWorkDecimal}`
    document.getElementById("broadcast").textContent = `${broadCastBinario} `;
    document.getElementById("broadcast-dec").textContent = ` ${broadCastDecimal}`;

    
}