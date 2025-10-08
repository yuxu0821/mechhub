
import wechatQrcode from '/public/wechat-qrcode.png';
import personalQrcode from '/public/personal-wechat.png';

const Contact = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-4">
    <h1 className="text-3xl font-bold text-white mb-8">联系方式</h1>
    <div className="flex flex-col md:flex-row gap-12 items-center">
      <div className="flex flex-col items-center">
        <img src={wechatQrcode} alt="微信公众号二维码" className="w-48 h-48 rounded-lg shadow-lg border-2 border-slate-700 bg-white" />
        <div className="mt-4 text-white text-lg">微信公众号</div>
      </div>
      <div className="flex flex-col items-center">
        <img src={personalQrcode} alt="个人微信二维码" className="w-48 h-48 rounded-lg shadow-lg border-2 border-slate-700 bg-white" />
        <div className="mt-4 text-white text-lg">个人微信</div>
      </div>
    </div>
  </div>
);

export default Contact;
