import "./Footer.css";

export default () => (
	<footer class="footer" semantic-props="3">
		<div class="footer-items">
			<span class="footer-items-element">
				&copy; {new Date().getFullYear()} Jess Sandoval. All rights reserved.
			</span>
		</div>
	</footer>
);