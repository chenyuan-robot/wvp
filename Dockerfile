FROM harbor.cowarobot.cn/docker.io/nginx:alpine

ENV HTML_DIR=/usr/share/nginx/html

COPY dist/ $HTML_DIR/
COPY nginx.conf /etc/nginx/nginx.conf
COPY docker-entrypoint.sh /docker-entrypoint.sh

RUN chmod +x /docker-entrypoint.sh

HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
    CMD curl -f http://localhost/ || exit 1

ENTRYPOINT ["/docker-entrypoint.sh"]
CMD ["sh", "-c", "nginx -g 'daemon off;'"]

EXPOSE 80
