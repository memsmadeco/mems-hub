import { json } from '../../lib/shared.js';
export const onRequestGet = ({ data }) => json({ email: data.email });
