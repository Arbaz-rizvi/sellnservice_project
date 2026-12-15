"use client"
import { useEffect, Fragment, memo } from "react";
import { usePathname } from "next/navigation";

const RemoveLocalStorage = () => {
    const pathname = usePathname();

    useEffect(() => {
        sessionStorage.removeItem("pricePreview");
        localStorage.removeItem("city");
    }, [pathname]);

    return <Fragment />;
};

export default memo(RemoveLocalStorage);
