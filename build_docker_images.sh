#!/bin/bash
set -e

help_string="$0 [-t] [-p] [-f]"

while getopts tpf opt
do
    case $opt in
        t)
            test=true
            ;;
        p)
            prod=true
            ;;
        f)
            option="--no-cache"
            ;;
        ?)
            echo help_string;
            exit
            ;;
       esac
done

#镜像仓库地址
repository="harbor.cowarobot.cn"
#名字空间
namespace="voyance"
#项目名称
packagename="web_wvprs-front"
publish="test"

if [[ $prod ]]; then
    namespace="softpro"
    publish="prod"
fi

if [[ $test ]]; then
    namespace="softrepo"
fi

if [[ ! -n $platform ]];then
    platform=`arch`
    echo "auto select arch:${platform}" 
fi

case $platform in
"arm64")
    platform="linux/arm64"
    ;;
"x86_64"|"amd64")
    platform="linux/amd64"
    ;;
*)
    echo "unknown cpu-arch ${platform}"
    echo "Use 'docker buildx ls' to get supported ARCH"
    exit
    ;;
esac

branch=$(git rev-parse --abbrev-ref HEAD)
commitid=$(git rev-parse --short HEAD)
datetime=$(date +%Y%m%d)

imagename=$repository/$namespace/$packagename
version=$publish.$branch.$commitid.$datetime
npm config set strict-ssl false
npm cache clean --force && npm --registry=http://registry.npmmirror.com install --production=false

if [[ $prod ]]; then

    npm run build:prod

    docker build $option --platform=$platform --network=host --build-arg PROD=$prod --build-arg TEST=$test -t $imagename:$version .
    docker push $imagename:$version
    
    docker tag $imagename:$version $imagename:${publish}_latest
    docker push $imagename:${publish}_latest

    docker tag $imagename:$version $imagename:$CI_COMMIT_SHA
    docker push $imagename:$CI_COMMIT_SHA
else
    npm run build:stage

    docker build $option --platform=$platform --network=host --build-arg PROD=$prod --build-arg TEST=$test -t $imagename:$version .
    docker tag $imagename:$version $imagename:${publish}_latest

    echo "push to dst registry"
    docker push $imagename:$version
    docker push $imagename:${publish}_latest
    docker rmi $imagename:$version
fi

