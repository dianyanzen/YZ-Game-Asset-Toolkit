// Pure bounded pixel tools. No I/O, network or arbitrary project code.
function pixelLine(x0,y0,x1,y1,width,height){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||width>128||height>128||![x0,y0,x1,y1].every(Number.isInteger)||x0<0||x1<0||y0<0||y1<0||x0>=width||x1>=width||y0>=height||y1>=height)throw Error('Pixel coordinates outside editor');
 const points=[],dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let err=dx+dy;
 while(true){points.push([x0,y0]);if(x0===x1&&y0===y1)break;const e=2*err;if(e>=dy){err+=dy;x0+=sx;}if(e<=dx){err+=dx;y0+=sy;}}
 return points;
}
function brushPixels(x,y,size,width,height){
 pixelLine(x,y,x,y,width,height);
 if(!Number.isInteger(size)||size<1||size>5)throw Error('Invalid brush size');
 const cells=[],offset=Math.floor(size/2);
 for(let j=0;j<size;j++)for(let i=0;i<size;i++){const px=x+i-offset,py=y+j-offset;if(px>=0&&py>=0&&px<width&&py<height)cells.push([px,py]);}
 return cells;
}
function hasVisiblePixels(rgba){
 if(!rgba||rgba.length%4!==0)return false;
 for(let i=3;i<rgba.length;i+=4)if(rgba[i]>0)return true;
 return false;
}
function draftMatches(original,index,frames,position){return Number.isInteger(index)&&index===position&&frames[index]===original;}
export {pixelLine,brushPixels,hasVisiblePixels,draftMatches};
