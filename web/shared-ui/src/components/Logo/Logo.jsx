import airvaultLogo from "../../assets/brand/airvault-logo.png";

function Logo() {
  return (
    <span className="flex items-center gap-2">
      <img
        src={airvaultLogo}
        alt=""
        className="h-10 w-10 shrink-0 object-contain"
      />
      <span className="flex flex-col">
        <span className="whitespace-nowrap text-[22px] font-extrabold leading-[21px] text-[#172B45]">
          AIRVAULT
        </span>
        <span className="whitespace-nowrap text-[10px] font-semibold leading-[12px] tracking-[0.02em] text-[#536982]">
          HVAC SPARE PARTS
        </span>
      </span>
    </span>
  );
}

export default Logo;
