import { useState } from "react";
import { createSubscriptionAction } from "../api/contactUs/contact";

export const useSubscription = () => {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubscribe = async () => {
        if (!email.trim()) {
            setMessage("Please enter your email address.");
            return;
        }

        setLoading(true);
        setMessage(null);

        const response = await createSubscriptionAction(email.trim());
        setLoading(false);

        if ("error" in response) {
            setMessage(response.error);
        } else {
            setMessage(response.message);
            setEmail("");
        }
    };

    return {
        email,
        setEmail,
        message,
        loading,
        handleSubscribe,
    };
};
