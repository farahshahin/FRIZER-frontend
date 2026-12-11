
import { useEffect, useState } from "react";

export default function useMobile() {
    const [isMobile, setIsMobile] = useState(window.matchMedia("(max-width: 767px)").matches);
    useEffect(() => {
        const mediaQuery = window.matchMedia("(max-width: 767px)");
        const handleChange = (event) => {setIsMobile(event.matches);};
        mediaQuery.addEventListener("change", handleChange);

        return () => {mediaQuery.removeEventListener("change", handleChange);};
    }, []);

    return isMobile;
}
