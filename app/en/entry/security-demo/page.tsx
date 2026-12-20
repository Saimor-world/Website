import SecurityDemoRoom from '@/components/SecurityDemoRoom';
export const metadata={title:'SAIMÔR · Security Demo',robots:{index:false,follow:false}};
export default async function Page({searchParams}:{searchParams:Promise<{finding?:string|string[]}>}){
 const {finding}=await searchParams;
 return <SecurityDemoRoom locale="en" finding={typeof finding==='string'?finding:undefined}/>;
}
