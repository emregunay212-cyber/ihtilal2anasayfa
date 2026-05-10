"use client";

import React from "react";
import { LoginModal } from "./LoginModal";
import { RegisterModal } from "./RegisterModal";

/**
 * Mounts both auth modals at the root. Each renders nothing when its state
 * doesn't match the current auth modal context state.
 */
export function AuthModals() {
	return (
		<>
			<LoginModal />
			<RegisterModal />
		</>
	);
}
