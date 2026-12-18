let i=0,imgArr=new Array();
imgArr[0]="https://pcm2.trplus.com.tw/1000x1000/sys-master/productImages/h03/h84/12604132458526/000000000024006776-gallery-01-20251031160519677.jpg";
imgArr[1]="https://www.shutterstock.com/zh-Hant/blog/wp-content/uploads/sites/11/2018/12/shutterstock_744976087.jpg?w=1250&h=1120&crop=1";
imgArr[2]="https://cdn1-next.cybassets.com/media/W1siZiIsIjE5NjU2L3Byb2R1Y3RzLzQyNTg0MjAzLzE2OTcxNzE5OTRfZTdiMTdmZjE3NWZlOTE3ZmE2NjkuanBlZyJdLFsicCIsInRodW1iIiwiNjAweDYwMCJdXQ.jpeg?sha=1be4a30620b3d7e3";

function showImg(){
  document.getElementById('ico').src= imgArr[i];
  i=(i+1)%3;
}

function show(){
  setInterval(showImg,2000);
}
show();